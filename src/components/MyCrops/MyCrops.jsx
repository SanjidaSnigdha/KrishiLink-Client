import { Link } from "react-router";
import Swal from "sweetalert2";
import { api } from "../../api/api";
import useApiData from "../../hooks/useApiData";
import useNow from "../../hooks/useNow";
import Countdown from "../Countdown/Countdown";

const MyCrops = () => {
  const { data: crops, error, reload } = useApiData("/my-crops");
  const now = useNow();

  const handleDelete = (id) => {
    api(`/crops/${id}`, { method: "DELETE" })
      .then(reload)
      .catch((e) => Swal.fire({ icon: "error", title: e.message }));
  };

  // old crops made before this update have no timer
  const list = (crops || []).filter((crop) => crop.expiresAt);

  return (
    <div className="p-4">
      <h1 className="font-bold text-4xl text-center text-primary font-inter">
        My Crops
      </h1>
      {error && <p className="text-center text-error mt-4">{error}</p>}
      {crops && list.length === 0 && (
        <p className="text-center my-10">You have not uploaded a crop yet.</p>
      )}
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Crop</th>
              <th>Price / kg</th>
              <th>Highest bid</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((crop) => {
              const open =
                crop.status === "open" && new Date(crop.expiresAt) > now;
              const sold = !open && crop.highestBid;
              return (
                <tr key={crop._id}>
                  <td>{crop.name}</td>
                  <td>{crop.pricePerUnit}</td>
                  <td>{crop.highestBid || "-"}</td>
                  <td>
                    {open && <Countdown expiresAt={crop.expiresAt}></Countdown>}
                    {sold && (
                      <>
                        Sold to {crop.highestBidderName} (
                        {crop.highestBidderEmail})
                      </>
                    )}
                    {!open && !sold && "Expired, not sold"}
                  </td>
                  <td className="flex gap-2">
                    <Link to={`/cropDetails/${crop._id}`} className="btn btn-xs">
                      Bids ({crop.bidCount})
                    </Link>
                    {!open && !sold && (
                      <Link
                        to="/createACrop"
                        state={{
                          name: crop.name,
                          type: crop.type,
                          image: crop.image,
                          quantity: crop.quantity,
                          location: crop.location,
                        }}
                        className="btn btn-xs btn-secondary"
                      >
                        Upload again
                      </Link>
                    )}
                    {crop.bidCount === 0 && (
                      <button
                        className="btn btn-xs btn-outline"
                        onClick={() => handleDelete(crop._id)}
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyCrops;
