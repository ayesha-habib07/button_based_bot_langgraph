// "use client";
// import { useState } from "react";

// import { BUSINESS_QUESTIONS } from "../lib/businessQuestions";

// export default function BusinessPanel() {
//   const [intent, setIntent] = useState("");
//   const [result, setResult] = useState(null);
//   const [activeQuestion, setActiveQuestion] = useState(null);

//   async function ask(question, type) {
//     setIntent(question);
//     const res = await fetch("/api/business", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ intent: question, questionType: type }),
//     });
//     if (!res.ok) {
//       const text = await res.text();
//       throw new Error(text || "API Error")
//     }
//     const data = await res.json();
//     setResult(data);
//   }

//   return (
//     <div className="p-6 max-w-3xl mx-auto text-white">
//       <h1 className="text-2xl font-bold mb-4">Business BYNC</h1>

//       <div className="grid grid-cols-2 gap-3 mb-6">
//         {BUSINESS_QUESTIONS.map(q => (
//           <button
//             key={q.type}
//             onClick={() => {
//               setActiveQuestion(q);
//               ask(q.label, q.type);
//             }}
//             className={`p-3 rounded text-sm transition cursor-pointer
//     ${activeQuestion?.type === q.type
//                 ? "bg-blue-600 ring-2 ring-blue-400"
//                 : "bg-gray-800 hover:bg-gray-700"
//               }`}
//           >
//             {q.label}
//           </button>
//         ))}
//       </div>

//       {result && (
//         <div className="bg-gray-900 p-4 rounded">
//           <p><b>Insight:</b> {result.insight}</p>
//           <p><b>Reasoning:</b> {result.reasoning}</p>
//           <p><b>Recommendation:</b> {result.recommendation}</p>
//         </div>
//       )}
//     </div>
//   );
// }




"use client";
import { useState } from "react";
import { BUSINESS_QUESTIONS } from "../lib/businessQuestions";

export default function BusinessPanel() {
  const [intent, setIntent] = useState("");
  const [result, setResult] = useState(null);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [loading, setLoading] = useState(false);

  async function ask(question, type) {
    try {
      setLoading(true);
      setIntent(question);

      const res = await fetch("/api/business", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          intent: question,
          questionType: type,
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "API Error");
      }

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({
        insight: "System error",
        reasoning: err.message,
        recommendation: "Try again in a moment",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto text-white">

      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Business BYNC</h1>
        {activeQuestion && (
          <span className="text-xs bg-blue-600 px-2 py-1 rounded">
            Live Insight
          </span>
        )}
      </div>

      {/* Question Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
        {BUSINESS_QUESTIONS.map((q) => (
          <button
            key={q.type}
            onClick={() => {
              setActiveQuestion(q);
              ask(q.label, q.type);
            }}
            className={`p-3 rounded text-sm text-left transition cursor-pointer
              ${activeQuestion?.type === q.type
                ? "bg-blue-600 ring-2 ring-blue-400"
                : "bg-gray-800 hover:bg-gray-700"
              }`}
          >
            {q.label}
          </button>
        ))}
      </div>

      {/* Result Panel */}
      {result && activeQuestion && (
        <div className="bg-gray-900 p-6 rounded-lg space-y-4">
          {/* Question Context */}
          <div className="border-b border-gray-700 pb-3 ">
            <p className="text-xs text-gray-400 uppercase mb-1 ">
              {activeQuestion.section || "Business Insight"}
            </p>
            <h2 className="text-lg font-semibold ">
              {activeQuestion.label}
            </h2>
          </div>

          {/* Insight */}
          <div className="bg-gray-800 p-4 rounded">
            <p className="text-sm text-gray-400 mb-1">Insight</p>
            <p>{result.insight}</p>
          </div>

          {/* Reasoning */}
          <div className="bg-gray-800 p-4 rounded">
            <p className="text-sm text-gray-400 mb-1">Reasoning</p>
            <p>{result.reasoning}</p>
          </div>

          {/* Recommendation */}
          <div className="bg-blue-900/40 p-4 rounded border border-blue-500">
            <p className="text-sm text-blue-300 mb-1">Recommended Action</p>
            <p>{result.recommendation}</p>
          </div>

          {loading && (
            <p className="text-sm text-gray-400 animate-pulse">
              Analyzing data...
            </p>
          )}
        </div>
      )}
    </div>
  );
}
