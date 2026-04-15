import { ChatAnthropic } from "@langchain/anthropic";
import { generateEmbeddings, translateText } from './rag-engine';
import dotenv from 'dotenv';
import { qdrant } from '../config/qdrant';

dotenv.config();

export async function checkConstitutionalRights(situation: string, language: string) {
  const englishSituation = await translateText(situation, language, 'en');
  
  const embedding = await generateEmbeddings(`Constitutional rights violation: ${englishSituation}`);
  
  let searchResults: any[] = [];
  try {
    searchResults = await qdrant.search('indian_judgments', {
      vector: embedding,
      limit: 5,
    });
  } catch(e) {}

  const precedents = searchResults.map(r => (r.payload as any)?.summary).join('\n');

  const chat = new ChatAnthropic({
    anthropicApiKey: process.env.ANTHROPIC_API_KEY,
    modelName: "claude-sonnet-4-20250514",
  });

  const prompt = `Analyze this situation for violations of Indian Constitutional rights or CrPC/IPC.
Situation: ${englishSituation}

Relevant precedents:
${precedents}

Output ONLY valid JSON matching this schema:
{
  "rights_violated": ["..."],
  "articles": ["Article 21", "..."],
  "sections": ["Section 41 CrPC", "..."],
  "immediate_actions": ["..."],
  "writs_available": ["..."],
  "complaint_template": "Markdown text of a complaint letter..."
}`;

  const response = await chat.invoke([
    ["system", "You are an expert constitutional lawyer in India."],
    ["human", prompt]
  ]);

  try {
    let rawText = response.content.toString();
    if(rawText.includes("```json")) {
        rawText = rawText.split("```json")[1].split("```")[0];
    }
    const result = JSON.parse(rawText.trim());
    
    // Translate the UI lists if language is not English
    if (language.split('-')[0] !== 'en') {
       result.complaint_template = await translateText(result.complaint_template, 'en', language);
    }
    
    return result;
  } catch (e) {
      console.error("Rights checker parsing failed", e);
      throw new Error("Rights checker failed");
  }
}
