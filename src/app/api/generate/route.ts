import OpenAI from "openai";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();
    if (!prompt) {
      return Response.json({ error: "Prompt is required" }, { status: 400 });
    }
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || process.env.DEEPSEEK_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: "You are an expert educational assistant. Provide clear, well-structured, helpful responses.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
    });
    return Response.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    console.error("API Error:", err);
    return Response.json({ error: err.message || "Internal server error" }, { status: 500 });
  }
}
