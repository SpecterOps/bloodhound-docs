// Must use arrow function syntax in Mintlify snippets
export const CollectUploadData = ({
  openHoundCollectorName,
  openHoundCollectorUrl,
}) => {
  return (
    <>
      <p>
        Use the <a href={openHoundCollectorUrl}>{openHoundCollectorName}</a> to collect data for this extension.
      </p>
    </>
  );
};

export default CollectUploadData;