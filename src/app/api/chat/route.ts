import { Configuration, OpenAIApi } from "openai";

export const config = {
  runtime: "edge",
};

export default async function handler(req: Request) {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  const { message } = await req.json();

  const configuration = new Configuration({
    apiKey: 'ollama',
    basePath: process.env.OLLAMA_URL || 'http://localhost:11434/v1',
  });

  const openai = new OpenAIApi(configuration);

  try {
    const completion = await openai.createCompletion({
      model: process.env.OLLAMA_MODEL || 'llama3.1:70b',
      prompt: message,
      max_tokens: 150,
    });

    return new Response(JSON.stringify(completion.data), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response("Error", { status: 500 });
  }
}