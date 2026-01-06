export async function loadContextNode(state) {
    return {
        intent:state.intent,
        venue:state.venue,
        metrics:state.metrics,
    };
}