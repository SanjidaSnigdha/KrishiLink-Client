import { Link } from "react-router";
import Countdown from "../Countdown/Countdown";

const Crop = ({ crop }) => {
  const { _id, name, type, image, pricePerUnit, highestBid, expiresAt } = crop;
  return (
    <div className="card bg-base-100 shadow-sm">
      <figure className="px-4 pt-4 relative">
        <img src={image} alt={name} className="w-full h-60 object-cover rounded" />
      </figure>
      <div className="card-body">
        <h2 className="font-bold text-xl text-primary font-inter">{name}</h2>
        <p className="absolute top-6 left-6 bg-accent text-primary px-3 py-1 rounded-full">
          {type}
        </p>
        <p className="text-secondary font-bold">
          Starting price: {pricePerUnit} BDT / kg
        </p>
        <p>Highest bid: {highestBid ? `${highestBid} BDT / kg` : "No bids yet"}</p>
        <Countdown expiresAt={expiresAt}></Countdown>
        <div className="card-actions">
          <Link to={`/cropDetails/${_id}`} className="btn btn-primary w-full">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Crop;
