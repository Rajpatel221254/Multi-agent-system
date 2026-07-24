import "dotenv/config";
import { ChatMistralAI } from "@langchain/mistralai";
import { createAgent } from "langchain";
import { listFiles, readFile, updateFiles } from "./tool.js";

const model = new ChatMistralAI({
  model: "mistral-medium-latest",
  apiKey: process.env.MISTRALAI_API_KEY,
  temperature: 0.7,
});

const agent = createAgent({
  model,
  tools: [readFile, listFiles, updateFiles],
});

await agent.invoke({
  messages: [
    {
      role: "user",
      content: "Just make page with raj in center , delete all other things",
    },
  ],
});
