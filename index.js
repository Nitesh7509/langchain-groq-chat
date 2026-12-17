
import dotenv from "dotenv";
dotenv.config();

import { ChatGroq } from "@langchain/groq";
import rl from "readline/promises";
import { stdin, stdout } from "process";

const readline = rl.createInterface({
  input: stdin,
  output: stdout,
});

const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "openai/gpt-oss-120b",
});

while (true) {
  const message = await readline.question("You: ");

  const stream = await model.stream([
    {
      role: "user",
      content: message,
    },
  ]);

  for await (const chunk of stream) {
    process.stdout.write(chunk.content);
  }

  console.log("\n");
}

