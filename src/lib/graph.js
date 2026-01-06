import { StateGraph, START, END } from "@langchain/langgraph";

import { buildPromptNode } from "./nodes/buildPrompt";
import { analyzeWithLLM } from "./nodes/analyzeWithLLM";
import { formatResponseNode } from "./nodes/formatResponse";

const graph = new StateGraph({
  channels: {
    intent: {},
    questionType:{},
    venue: {},
    metrics:{},
    prompt: {},
    rawResponse: {},
    result: {}
  }
});
graph
.addNode("build_prompt", buildPromptNode)
.addNode("analyze_llm", analyzeWithLLM)
.addNode("format_response", formatResponseNode)

.addEdge(START, "build_prompt")
.addEdge("build_prompt", "analyze_llm")
.addEdge("analyze_llm", "format_response")
.addEdge("format_response", END)

export const businessGraph = graph.compile();
