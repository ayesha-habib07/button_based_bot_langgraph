import { model } from "../model";

export async function analyzeWithLLM(state) {
  const response = await model.invoke(state.prompt);
  return {
    ...state,
   rawResponse :response.content,
  };

}
