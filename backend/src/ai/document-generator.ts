import { ChatAnthropic } from "@langchain/anthropic";
import dotenv from 'dotenv';
dotenv.config();

export async function generateDocument(templateType: string, variables: any) {
  const chat = new ChatAnthropic({
    anthropicApiKey: process.env.ANTHROPIC_API_KEY,
    modelName: "claude-sonnet-4-20250514",
  });

  const prompt = `You are a professional Indian corporate and litigation lawyer.
Generate a legally binding, completely formatted document for the following template type: ${templateType}.
Use the provided variables to fill in the blanks.
Return ONLY the document text formatted beautifully in Markdown.

Variables:
${JSON.stringify(variables, null, 2)}`;

  const response = await chat.invoke([
    ["system", "Generate legal documents in markdown formatted specifically for Indian jurisdiction."],
    ["human", prompt]
  ]);

  return response.content.toString();
}
