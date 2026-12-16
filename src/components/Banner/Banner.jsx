import { Link } from "react-router";
import bannerImg from "../../assets/banner.jpg";

const Banner = () => {
  return (
    <div className="h-[350px] md:h-[400px] lg:h-[450px] relative">
      <img
        src={bannerImg}
        alt="Agriculture banner"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h1 className="font-bold text-white max-w-2xl text-3xl md:text-4xl lg:text-5xl leading-tight drop-shadow">
          Grow Together <br />
          Build a Stronger <br />
          Agriculture Community
        </h1>
        <p className="text-white mt-4 md:text-lg drop-shadow">
          Connect with farmers, traders and consumers in one digital space
        </p>
        <Link to="/allCrops" className="btn btn-primary mt-6">
          Explore Crops
        </Link>
      </div>
    </div>
  );
};

export default Banner;
