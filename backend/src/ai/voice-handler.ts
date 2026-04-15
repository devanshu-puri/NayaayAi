// @ts-ignore
import speech from '@google-cloud/speech';
// @ts-ignore
import textToSpeech from '@google-cloud/text-to-speech';
import { translateText } from './rag-engine';

const speechClient = new speech.SpeechClient();
const ttsClient = new textToSpeech.TextToSpeechClient();

export async function transcribeAudio(audioBuffer: string, languageCode: string): Promise<string> {
    const audio = { content: audioBuffer };
    const config = {
        encoding: 'WEBM_OPUS' as const,
        sampleRateHertz: 48000,
        languageCode: languageCode,
    };
    
    const request = { audio, config };
    const [response] = await speechClient.recognize(request);
    
    const transcription = response.results
        ?.map((result: any) => result.alternatives?.[0]?.transcript)
        .join('\n') || '';
        
    return transcription;
}

export async function synthesizeAudio(text: string, languageCode: string): Promise<string> {
    // Map en-IN to en-IN-Wavenet-D, hi-IN to hi-IN-Wavenet-C, etc.
    let voiceName = 'en-IN-Wavenet-D';
    if (languageCode.startsWith('hi')) voiceName = 'hi-IN-Wavenet-C';
    else if (languageCode.startsWith('ta')) voiceName = 'ta-IN-Wavenet-A';
    else if (languageCode.startsWith('te')) voiceName = 'te-IN-Standard-A';

    const request = {
        input: { text: text },
        voice: { languageCode: languageCode, name: voiceName },
        audioConfig: { audioEncoding: 'MP3' as const },
    };

    const [response] = await ttsClient.synthesizeSpeech(request);
    if (!response.audioContent) throw new Error("TTS failed");
    
    return Buffer.from(response.audioContent).toString('base64');
}

export async function handleVoiceQuery(audioBase64: string, languageCode: string) {
    const transcript = await transcribeAudio(audioBase64, languageCode);
    const { processRAGQuery } = await import('./rag-engine');
    
    const ragResult = await processRAGQuery(transcript, languageCode);
    
    const audioOutBase64 = await synthesizeAudio(ragResult.answer, languageCode);
    
    return {
        transcript,
        text: ragResult.answer,
        audio: audioOutBase64,
        sources: ragResult.sources
    };
}
