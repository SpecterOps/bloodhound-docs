// Must use arrow function syntax in Mintlify snippets
export const ConfigurePrivilegeZones = ({ source, slug }) => {
  return (
    <>
      <p>
        The {source} extension includes <a href={`/opengraph/extensions/${slug}/privilege-zone-rules`}>specialized queries</a> that you can use to create <a href="/analyze-data/privilege-zones/rules#cypher">Cypher-based</a> Privilege Zone rules to classify high-value {source} assets. These queries are pre-installed with the extension bundle in BloodHound Enterprise.
      </p>

      <p>
        You can find links to download JSON files for each query from GitHub in the <a href={`/opengraph/extensions/${slug}/privilege-zone-rules`}>query documentation</a>. Import these files into BloodHound Community Edition using the <a href="/analyze-data/explore/cypher-search#import-and-export">query import workflow</a>.
      </p>
    </>
  );
};

export default ConfigurePrivilegeZones;
