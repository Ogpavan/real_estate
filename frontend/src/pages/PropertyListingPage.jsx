import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const propertyListings = [
  {
    title: "Sunset Grove Villas",
    type: "Luxury Homes",
    location: "Whitefield, Bangalore",
    price: "2.9 Cr",
    beds: 4,
    image: "/homepage-images/luxury-mansion-dusk.webp",
    verified: true,
    postedBy: "Builder",
    status: "Ready to move",
    area: 3200,
    amenities: ["Parking", "Lift"],
  },
  {
    title: "Octave Residency",
    type: "New Projects",
    location: "Chennai",
    price: "1.35 Cr",
    beds: 3,
    image: "/homepage-images/new-project-construction.webp",
    verified: true,
    postedBy: "Builder",
    status: "New Launch",
    area: 1800,
    amenities: ["Parking", "Vaastu Compliant"],
  },
  {
    title: "Vertex Commercial Hub",
    type: "Commercial",
    location: "Mumbai",
    price: "3.6 Cr",
    beds: 0,
    image: "/homepage-images/commercial-office-glass.webp",
    verified: false,
    postedBy: "Dealer",
    status: "Under Construction",
    area: 2500,
    amenities: ["Parking"],
  },
  {
    title: "Blue Ridge Estates",
    type: "Buy Property",
    location: "Pune",
    price: "1.2 Cr",
    beds: 3,
    image: "/homepage-images/luxury-mansion-interior-pool.webp",
    verified: true,
    postedBy: "Owner",
    status: "Ready to move",
    area: 1400,
    amenities: ["Parking", "Power Backup"],
  },
  {
    title: "Crescent View Residences",
    type: "Luxury Homes",
    location: "Hyderabad",
    price: "1.05 Cr",
    beds: 3,
    image: "/homepage-images/luxury-mansion-interior-pool.webp",
    verified: false,
    postedBy: "Builder",
    status: "New Launch",
    area: 2250,
    amenities: ["Lift", "Parking"],
  },
];

const typeFilters = ["Luxury Homes", "New Projects", "Commercial", "Buy Property"];
const bedOptions = ["1 RK/1 BHK", "2 BHK", "3 BHK", "4 BHK", "5 BHK", "5+ BHK"];
const statusOptions = ["New Launch", "Under Construction", "Ready to move"];
const postedByOptions = ["Owner", "Builder", "Dealer", "Feature Dealer"];
const amenityOptions = ["Parking", "Power Backup", "Vaastu Compliant", "Lift", "RERA Approved"];
const localities = [
  { name: "Rajendra Nagar", rating: "4.1" },
  { name: "Pilibhit Bypass Road", rating: "4.0" },
  { name: "Karamchari Nagar", rating: "3.9" },
  { name: "Ramganga Nagar", rating: "3.7" },
  { name: "Dohra Road", rating: "3.9" },
];

export default function PropertyListingPage() {
  const [selectedTypes, setSelectedTypes] = useState(new Set());
  const [selectedBeds, setSelectedBeds] = useState(new Set());
  const [selectedStatus, setSelectedStatus] = useState(new Set());
  const [selectedPostedBy, setSelectedPostedBy] = useState(new Set());
  const [selectedAmenities, setSelectedAmenities] = useState(new Set());
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [areaMin, setAreaMin] = useState("");
  const [areaMax, setAreaMax] = useState("");
  const [onlyPhotos, setOnlyPhotos] = useState(false);
  const [onlyVideos, setOnlyVideos] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggleSet = (value, setter) => {
    setter((prev) => {
      const next = new Set(prev);
      next.has(value) ? next.delete(value) : next.add(value);
      return next;
    });
  };

  const filteredListings = useMemo(() => {
    return propertyListings.filter((listing) => {
      const matchesType = selectedTypes.size === 0 || selectedTypes.has(listing.type);
      const matchesBeds =
        selectedBeds.size === 0 ||
        [...selectedBeds].some((bedOpt) => {
          if (bedOpt === "5+ BHK") return listing.beds >= 5;
          const num = parseInt(bedOpt);
          return !isNaN(num) && num === listing.beds;
        });
      const matchesStatus = selectedStatus.size === 0 || selectedStatus.has(listing.status);
      const matchesPosted =
        selectedPostedBy.size === 0 || selectedPostedBy.has(listing.postedBy);
      const matchesAmenities =
        selectedAmenities.size === 0 ||
        [...selectedAmenities].every((amenity) => listing.amenities.includes(amenity));
      const matchesVerified = !verifiedOnly || listing.verified;
      const matchesArea =
        (!areaMin || listing.area >= parseInt(areaMin)) &&
        (!areaMax || listing.area <= parseInt(areaMax));
      return (
        matchesType &&
        matchesBeds &&
        matchesStatus &&
        matchesPosted &&
        matchesAmenities &&
        matchesVerified &&
        matchesArea
      );
    });
  }, [
    selectedTypes,
    selectedBeds,
    selectedStatus,
    selectedPostedBy,
    selectedAmenities,
    verifiedOnly,
    areaMin,
    areaMax,
  ]);

  const FilterPanel = ({ className = "", showClose = false }) => (
    <aside
      className={`rounded-[12px] bg-[#F9FAFB] border border-[#E5E7EB] p-6 space-y-3 shadow-none ${className}`}
    >
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.4em] text-[#94A3B8]">Filters</p>
        {showClose && (
          <button
            onClick={() => setFiltersOpen(false)}
            className="text-xs font-semibold text-[#8B5CF6]"
          >
            Close
          </button>
        )}
      </div>
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.4em] text-[#94A3B8]">Verified properties</p>
        <label className="flex items-center justify-between text-sm font-semibold text-[#0F172A]">
          Verified by 99acres verification team
          <input
            type="checkbox"
            checked={verifiedOnly}
            onChange={() => setVerifiedOnly((prev) => !prev)}
            className="accent-[#8B5CF6]"
          />
        </label>
      </div>
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.4em] text-[#94A3AF]">Type of property</p>
        <div className="flex flex-wrap gap-2">
          {typeFilters.map((filter) => (
            <label
              key={filter}
              className="flex items-center gap-2 rounded-2xl border border-black/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F172A]"
            >
              <input
                type="checkbox"
                checked={selectedTypes.has(filter)}
                onChange={() => toggleSet(filter, setSelectedTypes)}
                className="accent-[#8B5CF6]"
              />
              {filter}
            </label>
          ))}
          <button className="text-xs font-semibold text-[#8B5CF6] underline underline-offset-2">+ 1 more</button>
        </div>
      </div>
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.4em] text-[#94A3AF]">No. of Bedrooms</p>
        <div className="flex flex-wrap gap-2">
          {bedOptions.map((bed) => (
            <label
              key={bed}
              className="flex items-center gap-2 rounded-2xl border border-black/10 px-3 py-2 text-xs font-semibold text-[#0F172A]"
            >
              <input
                type="checkbox"
                checked={selectedBeds.has(bed)}
                onChange={() => toggleSet(bed, setSelectedBeds)}
                className="accent-[#8B5CF6]"
              />
              {bed}
            </label>
          ))}
          <button className="text-xs font-semibold text-[#8B5CF6] underline underline-offset-2">+ 5 more</button>
        </div>
      </div>
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.4em] text-[#94A3AF]">Construction status</p>
        <div className="flex flex-col gap-2">
          {statusOptions.map((status) => (
            <label
              key={status}
              className="flex items-center gap-2 rounded-2xl border border-black/10 px-3 py-2 text-xs font-semibold text-[#0F172A]"
            >
              <input
                type="checkbox"
                checked={selectedStatus.has(status)}
                onChange={() => toggleSet(status, setSelectedStatus)}
                className="accent-[#8B5CF6]"
              />
              {status}
            </label>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.4em] text-[#94A3AF]">Posted by</p>
        <div className="flex flex-col gap-2">
          {postedByOptions.map((entry) => (
            <label
              key={entry}
              className="flex items-center gap-2 rounded-2xl border border-black/10 px-3 py-2 text-xs font-semibold text-[#0F172A]"
            >
              <input
                type="checkbox"
                checked={selectedPostedBy.has(entry)}
                onChange={() => toggleSet(entry, setSelectedPostedBy)}
                className="accent-[#8B5CF6]"
              />
              {entry}
            </label>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.4em] text-[#94A3AF]">Area (sq.ft.)</p>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="No min"
            value={areaMin}
            onChange={(e) => setAreaMin(e.target.value)}
            className="flex-1 rounded-2xl border border-black/10 px-3 py-2 text-xs font-semibold"
          />
          <input
            type="number"
            placeholder="No max"
            value={areaMax}
            onChange={(e) => setAreaMax(e.target.value)}
            className="flex-1 rounded-2xl border border-black/10 px-3 py-2 text-xs font-semibold"
          />
        </div>
      </div>
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.4em] text-[#94A3AF]">Localities</p>
        <div className="space-y-2 text-sm text-[#0F172A]">
          {localities.map((loc) => (
            <div key={loc.name} className="flex items-center justify-between">
              <span>{loc.name}</span>
              <span className="text-xs text-[#8B5CF6]">{loc.rating} ★</span>
            </div>
          ))}
          <button className="text-xs font-semibold text-[#8B5CF6] underline underline-offset-2">
            More Localities
          </button>
        </div>
      </div>
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.4em] text-[#94A3AF]">Visuals</p>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={onlyPhotos}
            onChange={() => setOnlyPhotos((prev) => !prev)}
            className="accent-[#8B5CF6]"
          />
          Properties with photos
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={onlyVideos}
            onChange={() => setOnlyVideos((prev) => !prev)}
            className="accent-[#8B5CF6]"
          />
          Properties with videos
        </label>
      </div>
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.4em] text-[#94A3AF]">Furnishing</p>
        <span className="text-sm font-semibold text-[#0F172A]">RERA Approved</span>
        <span className="text-sm font-semibold text-[#0F172A]">Vaastu Compliant</span>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <div className="w-full px-4 py-6 pt-24">
        <div className="flex justify-end lg:hidden px-2 mb-2">
          <button
            onClick={() => setFiltersOpen(true)}
            className="text-sm font-semibold text-[#0F172A] underline underline-offset-2"
          >
            Filters
          </button>
        </div>
        <div className="grid lg:grid-cols-[280px_1fr] gap-6 max-w-[1200px] mx-auto">
          <FilterPanel className="hidden lg:block sticky top-6" />
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[#4B5563]">{filteredListings.length} properties | showing all</p>
              <button className="text-sm text-[#8B5CF6] font-semibold">Sort by price</button>
            </div>
            {filteredListings.length === 0 && (
              <div className="rounded-2xl border border-dashed border-[#D1D5DB] bg-[#F9FAFB] p-6 text-sm text-[#4B5563]">
                No properties match the selected filters.
              </div>
            )}
            <div className="flex flex-col gap-6">
              {filteredListings.map((listing) => (
                <article
                  key={listing.title}
                  className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col gap-0 lg:flex-row"
                >
                  <div className="h-48 w-full lg:w-56 flex-shrink-0 overflow-hidden rounded-2xl">
                    <img
                      src={listing.image}
                      alt={listing.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="p-6 flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[9px] uppercase tracking-[0.5em] text-[#8B5CF6]">
                          {listing.type}
                        </p>
                        <h3 className="text-lg font-semibold text-[#0F172A]">{listing.title}</h3>
                      </div>
                      <span className="text-xs text-[#6B7280] uppercase tracking-[0.2em]">
                        {listing.postedBy}
                      </span>
                    </div>
                    <p className="text-sm text-[#4B5563]">{listing.location}</p>
                    <div className="flex flex-wrap gap-3 text-xs font-semibold text-[#0F172A] mt-2">
                      <span>{listing.price}</span>
                      <span>{listing.beds} beds</span>
                      <span>{listing.area} sq.ft.</span>
                      <span>{listing.status}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 text-[10px] text-[#6B7280] mt-3">
                      {listing.amenities.map((amenity) => (
                        <span key={amenity} className="px-2 py-1 border border-[#E5E7EB] rounded-full">
                          {amenity}
                        </span>
                      ))}
                    </div>
                    <div className="text-xs text-[#8B5CF6] mt-2">
                      {listing.verified ? "Verified" : "Unverified"} | RERA
                    </div>
                    <Link
                      to={`/listings/${encodeURIComponent(listing.title.toLowerCase().replace(/\s+/g, "-"))}`}
                      state={{ listing }}
                      className="mt-4 inline-block text-xs font-semibold text-[#8B5CF6] underline underline-offset-2"
                    >
                      View details
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
      {filtersOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur"
          onClick={() => setFiltersOpen(false)}
        >
          <div
            className="absolute inset-0 flex items-start justify-center overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <FilterPanel className="mx-auto mt-16 w-[90%] lg:hidden" showClose />
          </div>
        </div>
      )}
    </div>
  );
}
