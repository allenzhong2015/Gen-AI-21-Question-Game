import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: NextRequest) {
  const { history } = await req.json();

  const prompt = `
    You are playing 21 Questions. Ask the user your next yes/no/maybe question.
    Here is the conversation so far:\n${history.join("\n")}
    Ask the next question:
  `;

  const completion = await openai.chat.completions.create({
    messages: [{ role: "user", content: prompt }],
    model: "gpt-3.5-turbo",
  });

  const question = completion.choices[0].message.content;
  return NextResponse.json({ question });
}
