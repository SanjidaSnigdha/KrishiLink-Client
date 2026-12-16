import useApiData from "../../hooks/useApiData";
import CropGrid from "../Crop/CropGrid";

const AllCrops = () => {
  const { data: crops, error } = useApiData("/crops");
  return (
    <div className="p-4">
      <h1 className="font-bold text-4xl text-center text-primary font-inter">
        All Crops
      </h1>
      {error && <p className="text-center text-error mt-4">{error}</p>}
      {crops ? (
        <CropGrid crops={crops}></CropGrid>
      ) : (
        !error && <p className="text-center mt-6">Loading...</p>
      )}
    </div>
  );
};

export default AllCrops;
