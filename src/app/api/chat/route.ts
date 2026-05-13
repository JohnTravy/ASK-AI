/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import OpenAI from "openai";

// Initialize the OpenAI client with your API Key
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    // Using the SDK's chat completions method
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful AI assistant named ASK-AI." },
        { role: "user", content: message },
      ],
    });

    const aiContent = completion.choices[0].message.content;

    return NextResponse.json({ content: aiContent });
  } catch (error: any) {
    console.error("OpenAI Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch from OpenAI" },
      { status: 500 }
    );
  }
}