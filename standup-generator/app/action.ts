'use server'

import { GoogleGenerativeAI } from "@google/generative-ai";
import Groq from "groq-sdk";

// Gemini Setup
const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY!
);

// Groq Setup
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY!,
});

export async function formatStandup(formData: {
    yesterday: string;
    doing: string;
    blockers: string;
    tone: string;
    name: string;
}) {

    const prompt = `
You are an expert engineering team assistant.

Convert the following standup notes into a polished, detailed, professional Slack standup update.

Employee Name: ${formData.name}

Yesterday's Work:
${formData.yesterday}

Today's Plan:
${formData.doing}

Current Blockers:
${formData.blockers}

Selected Tone:
${formData.tone}

Instructions based on tone:

- Professional:
  Use corporate-style communication, polished wording, and structured updates.

- Casual & Friendly:
  Make it conversational, warm, and team-friendly while remaining professional.

- Short & Punchy:
  Keep it compact, energetic, and easy to skim.

- Detailed:
  Expand the updates with more clarity, context, and explanation.

Formatting Rules:
- Use Slack markdown formatting
- Use emojis where appropriate
- Add clear section headers
- Expand short user inputs into meaningful professional updates
- Make the response sound natural and human-written
- Keep good spacing between sections
- Do NOT include introductory phrases like:
  "Here is your standup update"

Expected format example:

🚀 *Daily Standup Update*

👤 *Name:*
Alex

✅ *Yesterday:*
- Completed the client presentation deck and finalized the UI improvements for the dashboard.
- Coordinated with the design team regarding feedback changes.

🎯 *Today:*
- Working on implementing the next presentation flow and refining component responsiveness.
- Planning to review pending API integration tasks.

🚧 *Blockers:*
- Waiting for approval from the team lead before proceeding with the next presentation phase.
`;
    // =========================
    // TRY GEMINI FIRST
    // =========================
    try {

        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash",
        });

        const result = await model.generateContent(prompt);

        const text = result.response.text();

        console.log("✅ Response from Gemini");

        return text;

    } catch (geminiError) {

        console.error("❌ Gemini Failed:", geminiError);

        // =========================
        // FALLBACK TO GROQ
        // =========================
        try {

            const completion = await groq.chat.completions.create({
                model: "llama-3.3-70b-versatile",

                messages: [
                    {
                        role: "user",
                        content: prompt,
                    },
                ],

                temperature: 0.7,
            });

            const groqText =
                completion.choices[0]?.message?.content ||
                "Unable to generate standup.";

            console.log("✅ Response from Groq");

            return groqText;

        } catch (groqError) {

            console.error("❌ Groq Failed:", groqError);

            throw new Error(
                "Both Gemini and Groq failed to generate the standup message."
            );
        }
    }
}