import { BUSINESS_QUESTIONS } from "../../lib/businessQuestions.js";

export async function buildPromptNode(state) {
 // Build focus map ONCE
  const focusMap = Object.fromEntries(
    BUSINESS_QUESTIONS.map(q => [q.type, q.focus])
  );


    const { intent, venue, metrics, questionType } = state;
    const focus =
    focusMap[questionType] ??
    `Provide a helpful business insight based on the data.`;


    // switch (questionType) {
    //     case "LOW_TRAFFIC":
    //         focus = `
    //             Analyze why traffic might currently be low.
    //             Consider time of day, recent patterns, and customer behavior.
    //             `;
    //         break;
    //     case "PEAK_HOURS":
    //         focus = `
    //             Identify peak hours based on traffic data.
    //             Highlight the busiest times clearly.
    //         `;
    //         break;
    //     case "PROMOTION":
    //         focus = `
    //             Suggest promotions based on current traffic trends.
    //             Focus on what would work today.
    //         `;
    //         break;

    //     case "OPPORTUNITY":
    //         focus = `
    //             Identify the biggest business opportunity today.
    //             Think about upselling, timing, and demand gaps.
    //         `;
    //         break;
    // }


    if (!venue) throw new Error("Venue missing.....  check db or graph state");


    if (!metrics || metrics.length === 0) throw new Error("Metrics missing for venue");
    const recent = metrics[0];


    // const prompt = `
    //     You are Business BYNC, an AI advisor for venue owners.

    //     Venue: ${venue.venueName}
    //     Category: ${venue.category}
    //     Tags: ${venue.tags.join(", ")}

    //     Recent Traffic Total: ${recent.traffic.total}
    //     Peak Hours: ${Object.entries(recent.traffic.hourly)
    //         .filter(([_, v]) => v > 90)
    //         .map(([h]) => h + ":00")
    //         .join(", ")}

    //     Owner Question:
    //     "${intent}"

    //     Return response in JSON:
    //     {
    //     "insight": "",
    //     "reasoning": "",
    //     "recommendation": ""
    //     }`


    const prompt = `
You are Business BYNC, an AI advisor for venue owners.

STRICT RULES:
- Respond with ONLY valid JSON
- Do NOT include markdown
- Do NOT include explanations
- Do NOT include text before or after JSON

Schema:
{
  "insight": string,
  "reasoning": string,
  "recommendation": string
}
${focus}
Venue: ${venue.venueName}
Category: ${venue.category}
Tags: ${venue.tags.join(", ")}

Recent Traffic Total: ${recent.traffic.total}
Peak Hours: ${Object.entries(recent.traffic.hourly)
            .filter(([_, v]) => v > 90)
            .map(([h]) => h + ":00")
            .join(", ")}

Owner Question:
"${intent}"
`;
    return {
        ...state,
        prompt,
    };
}