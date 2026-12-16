import useNow from "../../hooks/useNow";
import Crop from "./Crop";

const CropGrid = ({
  crops,
  emptyMessage = "No crops are open for bids now.",
}) => {
  const now = useNow();
  // a crop disappears the moment its timer ends
  const live = crops.filter((crop) => new Date(crop.expiresAt) > now);

  if (live.length === 0) {
    return <p className="text-center my-10">{emptyMessage}</p>;
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {live.map((crop) => (
        <Crop key={crop._id} crop={crop}></Crop>
      ))}
    </div>
  );
};

export default CropGrid;
