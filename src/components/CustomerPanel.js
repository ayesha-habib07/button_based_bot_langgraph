// 'use client';
// import { useState } from "react";
// import { CUSTOMER_INTENTS } from "../lib/customerIntentButtons";


// export default function CustomerPanel() {
//     const [activeIntent, setActiveIntent] = useState(null);
//     const [venues, setVenues] = useState([]);
//     const [loading, setLoading] = useState(false);


//     async function search(intent) {
//         setActiveIntent(intent);

//         const res = await fetch('/api/customer', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({
//                 intentType: intent.type,
//                 category: intent.category,
//                 tags: intent.tags,
//                 location: { lat: 31.5201, lng: 74.3436 }
//             }),
//         });
//         const data = await res.json();
//         setVenues(data.venues);
//     }
//     return (
//         <div className="p-6 max-w-4xl mx-auto text-white">
//             <h1 className="text-2xl font-bold mb-4">What are you in the mood for?</h1>

//             <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
//                 {CUSTOMER_INTENTS.map(intent => (
//                     <button
//                         key={intent.type}
//                         onClick={() => search(intent)}
//                         className={`p-3 rounded text-sm transition
//               ${activeIntent?.type === intent.type
//                                 ? "bg-green-600 ring-2 ring-green-400"
//                                 : "bg-gray-800 hover:bg-gray-700"}
//             `}
//                     >
//                         {intent.label}
//                     </button>
//                 ))}
//             </div>

//             {activeIntent && (
//                 <p className="text-sm text-gray-400 mb-3">
//                     Showing results for: <b>{activeIntent.label}</b>
//                 </p>
//             )}

         


// {loading && <p className="text-gray-400">Finding matches…</p>}

// {!loading && venues.length === 0 && activeIntent && (
//   <p className="text-gray-400">No venues match this intent right now.</p>
// )}


//             {venues.length > 0 && (
//                 <div className="grid gap-4">
//                     {venues.map(v => (
//                         <div key={v.venueId} className="bg-gray-900 p-4 rounded">
//                             <h2 className="text-lg font-semibold">{v.venueName}</h2>
//                             <p className="text-sm text-gray-400">
//                                 Popular now • Rating {v.rating ?? "—"} ⭐
//                             </p>
//                             <p className="text-sm mt-2">
//                                 Good match because it fits your interest in{" "}
//                                 <b>{activeIntent?.category?.toLowerCase()}</b>.
//                             </p>
//                         </div>
//                     ))}
//                 </div>
//             )}

//         </div>
//     );
// }




"use client";
import { useState } from "react";
import { CUSTOMER_INTENTS } from "../lib/customerIntentButtons";

export default function CustomerPanel() {
  const [activeIntent, setActiveIntent] = useState(null);
  const [venues, setVenues] = useState([]);     // ALWAYS ARRAY
  const [loading, setLoading] = useState(false);

  async function search(intent) {
    setActiveIntent(intent);
    setLoading(true);
    setVenues([]); // reset previous results

    try {
      const res = await fetch("/api/customer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          intentType: intent.type,
          category: intent.category,
          tags: intent.tags,
          location: { lat: 31.5201, lng: 74.3436 },
        }),
      });

      const data = await res.json();

  
      setVenues(Array.isArray(data.venues) ? data.venues : []);
    } catch (err) {
      console.error("Customer search failed", err);
      setVenues([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto text-white">
      <h1 className="text-2xl font-bold mb-4">
        What are you in the mood for?
      </h1>

      {/* INTENT BUTTONS */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        {CUSTOMER_INTENTS.map(intent => (
          <button
            key={intent.type}
            onClick={() => search(intent)}
            className={`p-3 rounded text-sm transition
              ${
                activeIntent?.type === intent.type
                  ? "bg-green-600 ring-2 ring-green-400"
                  : "bg-gray-800 hover:bg-gray-700"
              }
            `}
          >
            {intent.label}
          </button>
        ))}
      </div>

      {/* ACTIVE FILTER */}
      {activeIntent && (
        <p className="text-sm text-gray-400 mb-3">
          Showing results for: <b>{activeIntent.label}</b>
        </p>
      )}

      {/* LOADING */}
      {loading && (
        <p className="text-gray-400">Finding matches…</p>
      )}

      {/* EMPTY STATE */}
      {!loading && venues.length === 0 && activeIntent && (
        <p className="text-gray-400">
          No venues match this intent right now.
        </p>
      )}

      {/* RESULTS */}
      {venues.length > 0 && (
        <div className="grid gap-4">
          {venues.map(v => (
            <div key={v.venueId} className="bg-gray-900 p-4 rounded">
              <h2 className="text-lg font-semibold">{v.venueName}</h2>
              <p className="text-sm text-gray-400">
                Popular now • Rating {v.rating ?? "—"} ⭐
              </p>
              <p className="text-sm mt-2">
                Good match because it fits your interest in{" "}
                <b>{activeIntent?.category?.toLowerCase()}</b>.
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
