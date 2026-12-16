import { Link } from "react-router";
import useApiData from "../../hooks/useApiData";

const badge = {
  leading: "badge-success",
  won: "badge-success",
  outbid: "badge-warning",
  lost: "badge-error",
};

const MyBids = () => {
  const { data: bids, error } = useApiData("/my-bids");

  return (
    <div className="p-4">
      <h1 className="font-bold text-4xl text-center text-primary font-inter">
        My Bids: <span className="text-[#16A34A]">{bids?.length || 0}</span>
      </h1>
      {error && <p className="text-center text-error mt-4">{error}</p>}
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Crop</th>
              <th>Farmer</th>
              <th>Bid Price</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {(bids || []).map((bid, index) => (
              <tr key={bid._id}>
                <td>{index + 1}</td>
                <td>
                  <Link className="link" to={`/cropDetails/${bid.cropId}`}>
                    {bid.cropName}
                  </Link>
                </td>
                <td>
                  {bid.sellerName}
                  {bid.sellerEmail && <div>{bid.sellerEmail}</div>}
                </td>
                <td>{bid.amount}</td>
                <td>
                  <div
                    className={`badge ${badge[bid.status] || "badge-neutral"}`}
                  >
                    {bid.status}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyBids;
