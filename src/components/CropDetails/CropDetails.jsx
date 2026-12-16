import { useState } from "react";
import { useParams } from "react-router";
import Swal from "sweetalert2";
import { api } from "../../api/api";
import useApiData from "../../hooks/useApiData";
import useAuth from "../../hooks/useAuth";
import useNow from "../../hooks/useNow";
import Countdown from "../Countdown/Countdown";

const CropDetails = () => {
  const { id } = useParams();
  const { role } = useAuth();
  const now = useNow();
  const [saving, setSaving] = useState(false);
  const cropData = useApiData(`/crops/${id}`);
  const bidData = useApiData(`/crops/${id}/bids`);
  const crop = cropData.data;
  const bids = bidData.data || [];

  if (cropData.error) {
    return <p className="text-center text-error my-16">{cropData.error}</p>;
  }
  if (!crop) return <p className="text-center my-16">Loading...</p>;

  const open = crop.status === "open" && new Date(crop.expiresAt) > now;
  if (!open && !crop.isOwner) {
    return (
      <p className="text-center my-16">
        Bidding has ended. If you won, check your email and My Bids.
      </p>
    );
  }

  const handleBidSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    setSaving(true);
    api("/bids", {
      method: "POST",
      body: { cropId: id, amount: form.amount.value },
    })
      .then(() => {
        form.reset();
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Your bid has been placed.",
          showConfirmButton: false,
          timer: 1500,
        });
      })
      .catch((error) => Swal.fire({ icon: "error", title: error.message }))
      .finally(() => {
        setSaving(false);
        cropData.reload();
        bidData.reload();
      });
  };

  return (
    <div className="p-4">
      <div className="max-w-xl mx-auto space-y-2">
        <img
          src={crop.image}
          alt={crop.name}
          className="w-full h-72 object-cover rounded"
        />
        <h1 className="font-bold text-3xl text-primary">{crop.name}</h1>
        <p>
          {crop.type} · {crop.quantity} kg · {crop.location}
        </p>
        <p>Farmer: {crop.sellerName}</p>
        <p className="font-bold">
          Starting price: {crop.pricePerUnit} BDT / kg
        </p>
        <Countdown expiresAt={crop.expiresAt}></Countdown>

        {/* only bidders can bid */}
        {open && role === "bidder" && (
          <form onSubmit={handleBidSubmit} className="flex gap-2">
            <input
              name="amount"
              type="number"
              step="any"
              min={crop.pricePerUnit}
              className="input"
              placeholder="Your bid (BDT / kg)"
              required
            />
            <button className="btn btn-primary" disabled={saving}>
              Place Your Bid
            </button>
          </form>
        )}
      </div>

      <h2 className="font-bold text-2xl text-center text-primary mt-10">
        Bids for this crop: <span className="text-[#16A34A]">{bids.length}</span>
      </h2>
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>SL No.</th>
              <th>Bidder Name</th>
              {crop.isOwner && <th>Bidder Email</th>}
              <th>Bid Price</th>
            </tr>
          </thead>
          <tbody>
            {bids.map((bid, index) => (
              <tr key={bid._id}>
                <th>{index + 1}</th>
                <td>{bid.bidderName}</td>
                {crop.isOwner && <td>{bid.bidderEmail}</td>}
                <td>{bid.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CropDetails;
