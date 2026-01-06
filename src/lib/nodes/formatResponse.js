export async function formatResponseNode(state) {
    try {
        const text = state.rawResponse;
        console.log("RAW LLM RESPONSE:", text);

        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error("No JSON found in LLM response");
        }

        return {
            ...state,
            result: JSON.parse(jsonMatch[0]),
        };
    } catch (error) {
        return {
            ...state,
            result: {
                insight: "Unable to parse AI response",
                reasoning: error.message,
                recommendation: "Try again and adjust prompt",
            },
        };
    }
}
