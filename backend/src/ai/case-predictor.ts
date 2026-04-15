import { ChatAnthropic } from "@langchain/anthropic";
import { generateEmbeddings } from './rag-engine';
import { qdrant } from '../config/qdrant';
import dotenv from 'dotenv';

dotenv.config();

export async function predictCaseOutcome(params: {
  case_type: string,
  acts: string[],
  facts: string,
  court_level: string,
  defendant_type: string,
  state: string
}) {
  const queryStr = `Fact summary: ${params.facts}. Case type: ${params.case_type}. Acts: ${params.acts.join(', ')}. Court: ${params.court_level}. Defendant: ${params.defendant_type}`;
  const embedding = await generateEmbeddings(queryStr);
  
  let searchResults: any[] = [];
  try {
    searchResults = await qdrant.search('indian_judgments', {
      vector: embedding,
      limit: 20,
    });
  } catch (err) {
    console.warn("Qdrant search failed for prediction", err);
  }

  const contextSegments = searchResults.map(res => {
    const p = res.payload as any;
    return `Citation: ${p?.citation} | Outcome: ${p?.outcome}`;
  }).join('\n');

  const chat = new ChatAnthropic({
    anthropicApiKey: process.env.ANTHROPIC_API_KEY,
    modelName: "claude-sonnet-4-20250514",
  });

  const prompt = `Analyze this case and output ONLY a JSON object with outcome prediction.
  
Parameters:
Case Type: ${params.case_type}
Acts: ${params.acts.join(', ')}
Facts: ${params.facts}
Court Level: ${params.court_level}
Defendant Type: ${params.defendant_type}
State: ${params.state}

Similar Historical Precedents:
${contextSegments}

Expected JSON Schema:
{
  "winProbability": <number 0-100>,
  "averageDurationDays": <number>,
  "estimatedCostINR": <number>,
  "keySuccessFactors": ["..."],
  "keyRiskFactors": ["..."],
  "similarCases": [{"citation": "...", "outcome": "...", "relevanceScore": <number>}],
  "recommendedStrategy": "...",
  "nextSteps": ["..."]
}

Output JSON directly:`;

  const response = await chat.invoke([
    ["system", "You are an expert Indian legal AI data scientist."],
    ["human", prompt]
  ]);

  try {
    let rawText = response.content.toString();
    if(rawText.includes("```json")) {
        rawText = rawText.split("```json")[1].split("```")[0];
    }
    return JSON.parse(rawText.trim());
  } catch (e) {
      console.error("Failed to parse Claude JSON prediction:", e);
      throw new Error("Prediction parsing failed");
  }
}
