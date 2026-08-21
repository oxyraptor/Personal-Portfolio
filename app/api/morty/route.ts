import { NextRequest, NextResponse } from "next/server";
import { getMortySystemPrompt } from "@/lib/morty/systemPrompt";
import { handleLocalMortyQuery } from "@/lib/morty/localEngine";

interface ClientMessage {
  role: "user" | "morty";
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message: string = (body.message || "").trim();
    const history: ClientMessage[] = body.history || [];
    const repetitionCount: number = body.repetitionCount || 0;

    if (!message) {
      return NextResponse.json(
        { response: "Uhh... you didn't say anything. Ask me about Mandar or pop culture!" },
        { status: 200 }
      );
    }

    const geminiApiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    const openaiApiKey = process.env.OPENAI_API_KEY;
    const groqApiKey = process.env.GROQ_API_KEY;
    const genericApiKey = process.env.AI_API_KEY;

    // 1. Try Gemini API if key is present
    if (geminiApiKey) {
      try {
        const systemPrompt = getMortySystemPrompt(repetitionCount);

        // Format history for Gemini API
        const contents = [];

        // Include recent history (last 8 turns for context window efficiency)
        const recentHistory = history.slice(-8);
        for (const item of recentHistory) {
          contents.push({
            role: item.role === "morty" ? "model" : "user",
            parts: [{ text: item.content }],
          });
        }

        // Add current message
        contents.push({
          role: "user",
          parts: [{ text: message }],
        });

        // Use gemini-3.1-flash-lite or configured model
        const model = process.env.AI_MODEL || "gemini-3.1-flash-lite";
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiApiKey}`;

        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: systemPrompt }],
            },
            contents,
            generationConfig: {
              temperature: 0.85 + Math.min(repetitionCount * 0.1, 0.4),
              maxOutputTokens: 1000,
            },
          }),
        });

        if (res.ok) {
          const data = await res.json();
          const candidate = data.candidates?.[0];
          const text = candidate?.content?.parts?.[0]?.text;
          if (text) {
            return NextResponse.json({ response: text.trim() });
          }
        }
      } catch (err) {
        console.error("Gemini API error, falling back to local Morty engine:", err);
      }
    }

    // 2. Try OpenAI API if key is present
    if (openaiApiKey || genericApiKey) {
      const apiKey = openaiApiKey || genericApiKey;
      try {
        const systemPrompt = getMortySystemPrompt(repetitionCount);
        const messages = [
          { role: "system", content: systemPrompt },
          ...history.slice(-8).map((m) => ({
            role: m.role === "morty" ? "assistant" : "user",
            content: m.content,
          })),
          { role: "user", content: message },
        ];

        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: process.env.AI_MODEL || "gpt-4o-mini",
            messages,
            temperature: 0.85 + Math.min(repetitionCount * 0.1, 0.4),
            max_tokens: 800,
          }),
        });

        if (res.ok) {
          const data = await res.json();
          const text = data.choices?.[0]?.message?.content;
          if (text) {
            return NextResponse.json({ response: text.trim() });
          }
        }
      } catch (err) {
        console.error("OpenAI API error, falling back to local Morty engine:", err);
      }
    }

    // 3. Try Groq API if key is present
    if (groqApiKey) {
      try {
        const systemPrompt = getMortySystemPrompt(repetitionCount);
        const messages = [
          { role: "system", content: systemPrompt },
          ...history.slice(-8).map((m) => ({
            role: m.role === "morty" ? "assistant" : "user",
            content: m.content,
          })),
          { role: "user", content: message },
        ];

        const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${groqApiKey}`,
          },
          body: JSON.stringify({
            model: process.env.AI_MODEL || "llama-3.3-70b-versatile",
            messages,
            temperature: 0.85 + Math.min(repetitionCount * 0.1, 0.4),
            max_tokens: 800,
          }),
        });

        if (res.ok) {
          const data = await res.json();
          const text = data.choices?.[0]?.message?.content;
          if (text) {
            return NextResponse.json({ response: text.trim() });
          }
        }
      } catch (err) {
        console.error("Groq API error, falling back to local Morty engine:", err);
      }
    }

    // 4. Default / Offline Fallback to Local Intelligent Morty Engine
    const localResponse = handleLocalMortyQuery(message, history, repetitionCount);
    return NextResponse.json({ response: localResponse });
  } catch (error) {
    console.error("Morty API handler error:", error);
    return NextResponse.json(
      { response: "Uhh... something went wrong with my neural connection or whatever. Try asking again!" },
      { status: 500 }
    );
  }
}
