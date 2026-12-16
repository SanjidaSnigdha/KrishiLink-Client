import useApiData from "../../hooks/useApiData";
import CropGrid from "../Crop/CropGrid";

const LatestCropPosts = () => {
  const { data: crops, error } = useApiData("/latest-crops");
  return (
    <div className="mt-15">
      <h1 className="font-bold text-4xl text-center text-primary font-inter">
        Latest <span className="text-[#16A34A]">Crops</span>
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

export default LatestCropPosts;
