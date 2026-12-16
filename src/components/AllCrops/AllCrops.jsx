import { useMemo, useState } from "react";
import useApiData from "../../hooks/useApiData";
import useNow from "../../hooks/useNow";
import CropGrid from "../Crop/CropGrid";

const AllCrops = () => {
  const { data: crops, error } = useApiData("/crops");
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const now = useNow();

  const types = useMemo(() => {
    if (!crops) return [];
    return [
      ...new Set(crops.map((crop) => crop.type).filter(Boolean)),
    ].sort();
  }, [crops]);

  const filtered = useMemo(() => {
    if (!crops) return [];
    const term = search.trim().toLowerCase();
    return crops.filter((crop) => {
      if (new Date(crop.expiresAt) <= now) return false;
      if (type !== "all" && crop.type !== type) return false;
      if (!term) return true;
      return [crop.name, crop.type, crop.location].some((value) =>
        String(value || "").toLowerCase().includes(term),
      );
    });
  }, [crops, search, type, now]);

  const hasFilters = Boolean(search.trim()) || type !== "all";
  const clearFilters = () => {
    setSearch("");
    setType("all");
  };

  return (
    <div className="p-4">
      <h1 className="font-bold text-4xl text-center text-primary font-inter">
        All Crops
      </h1>
      {error && <p className="text-center text-error mt-4">{error}</p>}
      {crops ? (
        <>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mt-6">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, type or location"
              aria-label="Search crops"
              className="input w-full max-w-sm"
            />
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              aria-label="Filter by crop type"
              className="select w-full max-w-xs"
            >
              <option value="all">All types</option>
              {types.map((cropType) => (
                <option key={cropType} value={cropType}>
                  {cropType}
                </option>
              ))}
            </select>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="btn btn-ghost"
              >
                Clear filters
              </button>
            )}
          </div>
          <p className="text-center text-sm mt-3">
            {filtered.length} open {filtered.length === 1 ? "crop" : "crops"}
            {hasFilters ? " match your filters" : ""}
          </p>
          <CropGrid
            crops={filtered}
            emptyMessage={
              hasFilters
                ? "No crops match your search or filter."
                : undefined
            }
          />
        </>
      ) : (
        !error && <p className="text-center mt-6">Loading...</p>
      )}
    </div>
  );
};

export default AllCrops;
