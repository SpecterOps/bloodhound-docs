# Documentation validation checklist

Run `mint` commands from the `docs/` directory after changing documentation. Run `npm run lint:docs` from the repository root or `docs/`, after `npm ci` (requires Node 26, matching `.github/workflows/lint.yaml`). Use the smallest relevant set for the change, and report anything you could not run.

| Change | Required checks |
| --- | --- |
| Any documentation change | `mint validate`, `mint broken-links` |
| Markdown/MDX content or lint config changes | `npm run lint:docs` |
| Images, UI instructions, navigation, or layout | `mint a11y` |
| Layout or navigation changes | `mint dev` for a local preview |
| Project-specific workflow | Check the repository `justfile` and run the applicable recipe |

The `lint` pull request check is blocking: it fails on any lint warning in an added, modified, or renamed `.mdx` file under `docs/`. It doesn't lint other files, so run `npm run lint:docs` after changing lint config or dependencies. See [Lint rules](style-guide.md#lint-rules) for how to fix common warnings.

Before handoff, also inspect the diff for:

- Correct frontmatter, headings, links, image paths, imports, and Mintlify syntax
- Correct Enterprise and Community Edition labeling
- Reused nearby patterns and updated navigation for new, removed, or moved pages
- Meaningful alt text and redacted screenshot data
