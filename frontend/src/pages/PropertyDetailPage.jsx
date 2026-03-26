import { Link, useLocation } from "react-router-dom";

export default function PropertyDetailPage() {
  const location = useLocation();
  const listing = location.state?.listing;

  if (!listing) {
    return (
      <div className="min-h-screen bg-white px-4 py-24 text-[#0F172A]">
        <div className="mx-auto max-w-4xl rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-8">
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#8B5CF6]">Property details</p>
          <h1 className="mt-2 text-2xl font-semibold">No property data found</h1>
          <p className="mt-3 text-sm text-[#4B5563]">
            Open this page from the listings screen using the View details action.
          </p>
          <Link
            to="/listings"
            className="mt-6 inline-block rounded-xl bg-[#8B5CF6] px-4 py-2 text-sm font-semibold text-white"
          >
            Back to listings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white px-4 py-24 text-[#0F172A]">
      <div className="mx-auto max-w-5xl space-y-6">
        <Link to="/listings" className="text-sm font-semibold text-[#8B5CF6] underline underline-offset-2">
          Back to listings
        </Link>

        <article className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
          <div className="grid gap-0 lg:grid-cols-[1.2fr_1fr]">
            <div className="h-72 lg:h-full">
              <img
                src={listing.image}
                alt={listing.title}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="space-y-5 p-6">
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#8B5CF6]">Property details</p>
              <div>
                <h1 className="text-2xl font-semibold text-[#0F172A]">{listing.title}</h1>
                <p className="mt-1 text-sm text-[#4B5563]">{listing.location}</p>
              </div>
              <p className="text-3xl font-semibold text-[#0F172A]">{listing.price}</p>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-3">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#94A3B8]">Type</p>
                  <p className="mt-1 text-sm font-semibold">{listing.type}</p>
                </div>
                <div className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-3">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#94A3B8]">Status</p>
                  <p className="mt-1 text-sm font-semibold">{listing.status}</p>
                </div>
                <div className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-3">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#94A3B8]">Bedrooms</p>
                  <p className="mt-1 text-sm font-semibold">{listing.beds} BHK</p>
                </div>
                <div className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-3">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#94A3B8]">Area</p>
                  <p className="mt-1 text-sm font-semibold">{listing.area} sq.ft.</p>
                </div>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#94A3B8]">Highlights</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {listing.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="rounded-full border border-[#D8B4FE] bg-white px-3 py-1 text-xs font-semibold text-[#6D28D9]"
                    >
                      {amenity}
                    </span>
                  ))}
                  <span className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs text-[#4B5563]">
                    Posted by {listing.postedBy}
                  </span>
                  <span className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs text-[#4B5563]">
                    {listing.verified ? "Verified listing" : "Verification pending"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
