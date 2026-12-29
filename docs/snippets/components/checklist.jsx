'use client';

export const Checklist = ({ checklistKey, title, children }) => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    // Load saved state from localStorage
    const saved = localStorage.getItem(`checklist-${checklistKey}`);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setItems(parsed);
      } catch {
        // Fall back to the default unchecked state if saved data is malformed.
        const listItems = document.querySelectorAll(`[data-checklist="${checklistKey}"] [role="listitem"]`);
        setItems(new Array(listItems.length).fill(false));
      }
    } else {
      // Initialize based on number of list items
      const listItems = document.querySelectorAll(`[data-checklist="${checklistKey}"] [role="listitem"]`);
      setItems(new Array(listItems.length).fill(false));
    }
  }, [checklistKey]);

  useEffect(() => {
    // Save to localStorage whenever items change
    if (items.length > 0) {
      localStorage.setItem(`checklist-${checklistKey}`, JSON.stringify(items));
    }
  }, [items, checklistKey]);

  const handleToggle = (index) => {
    setItems(prev => {
      const newItems = [...prev];
      newItems[index] = !newItems[index];
      return newItems;
    });
  };

  return (
    <div className="checklist-container" data-checklist={checklistKey}>
      {title && <h3 className="checklist-title">{title}</h3>}
      <div className="checklist-content">
        {React.Children.map(children, (child) => {
          if (!React.isValidElement(child)) {
            return child;
          }
          // Mintlify passes its own list components, so don't match on 'ul' or 'li'.
          // The only element a checklist wraps is its Markdown list.
          // A plain <ul> or <li> here is also swapped for Mintlify's, which drops the class.
          return (
            <div className="checklist-list" role="list">
              {React.Children.toArray(child.props.children)
                .filter(React.isValidElement)
                .map((li, liIndex) => (
                  <div key={liIndex} role="listitem">
                    <label>
                      <input
                        type="checkbox"
                        checked={items[liIndex] || false}
                        onChange={() => handleToggle(liIndex)}
                      />
                      <span className="task-text">{li.props.children}</span>
                    </label>
                  </div>
                ))}
            </div>
          );
        })}
      </div>
      
      <style jsx>{`
        .checklist-container {
          display: block;
          margin: 1rem 0;
          padding: 1rem;
          border-radius: 0.5rem;
          background: var(--background-secondary, #f4f4f4);
        }

        .dark .checklist-container {
          background: var(--background-secondary, #1a1a1a);
        }

        .checklist-title {
          margin-top: 0;
          margin-bottom: 1rem;
          color: var(--text-primary, #1d1b20);
        }

        .dark .checklist-title {
          color: var(--text-primary, #ffffff);
        }

        .checklist-content {
          position: relative;
        }

        .checklist-list [role='listitem'] {
          margin: 0.5rem 0;
        }

        .checklist-container label {
          display: grid;
          grid-template-columns: 1.5rem 1fr;
          gap: 0.5rem;
          align-items: start;
          padding: 0.5rem;
          border-radius: 0.25rem;
          cursor: pointer;
          color: var(--text-secondary, #55595c);
          transition: all 0.2s ease;
        }

        .dark .checklist-container label {
          color: var(--text-secondary, #a0a0a0);
        }

        .checklist-container label:hover {
          background: var(--background-tertiary, #e3e7ea);
        }

        .dark .checklist-container label:hover {
          background: var(--background-tertiary, #2a2a2a);
        }

        .checklist-container input[type='checkbox'] {
          appearance: none;
          -webkit-appearance: none;
          width: 1.25rem;
          height: 1.25rem;
          border: 2px solid var(--border-primary, #cacfd3);
          border-radius: 0.25rem;
          margin: 0;
          cursor: pointer;
          transition: all 0.2s ease;
          flex-shrink: 0;
          position: relative;
        }

        .dark .checklist-container input[type='checkbox'] {
          border-color: var(--border-primary, #404040);
        }

        .checklist-container input[type='checkbox']:focus-visible {
          outline: 2px solid var(--accent-primary, #00aa66);
          outline-offset: 2px;
        }

        .checklist-container input[type='checkbox']:checked {
          background-color: var(--accent-primary, #00aa66);
          border-color: var(--accent-primary, #00aa66);
        }

        .checklist-container input[type='checkbox']:checked::after {
          content: '';
          position: absolute;
          display: block;
          width: 0.5rem;
          height: 0.875rem;
          border: solid white;
          border-width: 0 2px 2px 0;
          transform: translate(0.25rem, -0.125rem) rotate(45deg);
        }

        .checklist-container label:has(> input[type='checkbox']:checked) {
          color: var(--accent-primary, #00aa66);
          text-decoration: line-through;
          text-decoration-color: var(--accent-primary, #00aa66);
        }

        .task-text {
          line-height: 1.5;
        }
      `}
    </style>
    </div>
  );
};
