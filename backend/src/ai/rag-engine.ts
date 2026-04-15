import { ChatAnthropic } from "@langchain/anthropic";
import { pipeline } from '@xenova/transformers';
import { qdrant } from '../config/qdrant';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

let extractor: any;
async function getExtractor() {
  if (!extractor) {
    extractor = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
  }
  return extractor;
}

export async function generateEmbeddings(text: string): Promise<number[]> {
  const ex = await getExtractor();
  const output = await ex(text, { pooling: 'mean', normalize: true });
  return Array.from(output.data);
}

export async function translateText(text: string, source: string, target: string): Promise<string> {
  let sourceLang = source.split('-')[0];
  let targetLang = target.split('-')[0];
  if (sourceLang === targetLang) return text;
  
  try {
    const res = await axios.post(`${process.env.LIBRETRANSLATE_URL}/translate`, {
      q: text,
      source: sourceLang,
      target: targetLang,
      format: "text"
    });
    return res.data.translatedText;
  } catch (error) {
    console.error('Translation failed:', error);
    return text; // fallback to original
  }
}

export async function processRAGQuery(query: string, language: string) {
  const englishQuery = await translateText(query, language, 'en');

  const embedding = await generateEmbeddings(englishQuery);

  let searchResults: any[] = [];
  try {
    searchResults = await qdrant.search('indian_judgments', {
      vector: embedding,
      limit: 5,
    });
  } catch (err) {
    console.warn("Qdrant search failed, proceeding without context", err);
  }

  const contextSegments = searchResults.map(res => {
    const payload = res.payload as any;
    return `Case: ${payload.citation} (${payload.court}, ${payload.judgment_date})
Summary: ${payload.summary}
Outcome: ${payload.outcome}`;
  }).join('\n\n');

  const chat = new ChatAnthropic({
    anthropicApiKey: process.env.ANTHROPIC_API_KEY,
    modelName: "claude-sonnet-4-20250514",
  });

  const systemMessage = `You are NyaayAI, India's premier legal assistant.
Cite Section numbers (e.g., Section 106 Transfer of Property Act), reference case citations strictly from the context, explain in simple terms, provide actionable next steps, suggest consulting a registered advocate when uncertain.

Context:
${contextSegments}`;

  const response = await chat.invoke([
    ["system", systemMessage],
    ["human", englishQuery]
  ]);

  const answer = response.content.toString();
  const translatedAnswer = await translateText(answer, 'en', language);

  const sources = searchResults.map(res => {
    const p = res.payload as any;
    return {
      citation: p?.citation,
      court: p?.court,
      relevanceScore: res.score,
      summary: p?.summary
    };
  });

  return { answer: translatedAnswer, sources, usage: response.response_metadata };
}
