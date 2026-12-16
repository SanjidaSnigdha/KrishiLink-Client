import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import Swal from "sweetalert2";
import { api } from "../../api/api";

const fields = [
  { name: "name", label: "Crop name" },
  { name: "type", label: "Type (Vegetable, Fruit, Grain...)" },
  { name: "image", label: "Image URL", type: "url" },
  { name: "pricePerUnit", label: "Starting price (BDT per kg)", type: "number" },
  { name: "quantity", label: "Quantity (kg)", type: "number" },
  { name: "location", label: "Location" },
];

const CreateACrop = () => {
  // filled in when the farmer clicks "Upload again"
  const old = useLocation().state || {};
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  const handleCreateACrop = (e) => {
    e.preventDefault();
    const crop = Object.fromEntries(new FormData(e.target));
    setSaving(true);
    api("/crops", { method: "POST", body: crop })
      .then(() => {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Your crop is open for bids for 2 hours.",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate("/myCrops");
      })
      .catch((error) => Swal.fire({ icon: "error", title: error.message }))
      .finally(() => setSaving(false));
  };

  return (
    <div className="lg:w-1/2 mx-auto p-4">
      <h1 className="font-bold text-4xl text-center text-primary font-inter mt-8">
        Create A Crop
      </h1>
      <form onSubmit={handleCreateACrop}>
        <fieldset className="fieldset max-w-sm mx-auto">
          {fields.map(({ name, label, type = "text" }) => (
            <div key={name}>
              <label className="label">{label}</label>
              <input
                type={type}
                name={name}
                className="input w-full"
                defaultValue={name === "pricePerUnit" ? "" : old[name]}
                min={type === "number" ? "0.01" : undefined}
                step={type === "number" ? "any" : undefined}
                required
              />
            </div>
          ))}
          <button className="btn btn-secondary mt-4 mb-3" disabled={saving}>
            Add a product
          </button>
        </fieldset>
      </form>
    </div>
  );
};

export default CreateACrop;
