
const VOICE_MAP: Record<string, string> = {
  'Female Natural': 'Aoede',
  'Female Professional': 'Kore',
  'Female Soft & Gentle': 'Achernar',
  'Female Energetic': 'Laomedeia',
  'Female News Presenter': 'Kore',
  'Male Natural': 'Puck',
  'Male Deep Voice': 'Charon',
  'Male Professional': 'Orus',
  'Male Friendly': 'Achird',
  'Male News Presenter': 'Charon',
};

export async function POST(request: Request): Promise<Response> {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: 'Gemini API key is not configured on the server.' },
        { status: 500 }
      );
    }

    const body = await request.json();

    const text = String(body.text || '').trim();
    const voicePreset = String(body.voicePreset || 'Female News Presenter');
    const voiceStyle = String(body.voiceStyle || 'Professional');

    if (!text) {
      return Response.json(
        { error: 'Please enter text to generate speech.' },
        { status: 400 }
      );
    }

    if (text.length > 5000) {
      return Response.json(
        { error: 'Text is too long. Maximum 5000 characters.' },
        { status: 400 }
      );
    }

    const voice = VOICE_MAP[voicePreset] || 'Kore';

    const newsStyle =
      voicePreset.includes('News Presenter') ||
      voiceStyle === 'News Presenter';

    const direction = newsStyle
      ? 'Speak like a professional television news presenter. Use clear pronunciation, confident delivery, a polished broadcast tone, natural pauses, and steady pacing. Do not sound robotic.'
      : `Speak in a ${voiceStyle.toLowerCase()} style with clear pronunciation and natural pacing.`;

    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/interactions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          model: 'gemini-3.8-flash-tts',
          input: `${direction}\n\nRead this text exactly as written:\n${text}`,
          response_format: {
            type: 'audio',
          },
          generation_config: {
            speech_config: [
              { voice },
            ],
          },
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error('Gemini TTS error:', result);

      return Response.json(
        { error: result.error?.message || 'Voice generation failed.' },
        { status: response.status }
      );
    }

    const audioBase64 = result.output_audio?.data;

    if (!audioBase64) {
      return Response.json(
        { error: 'No audio was returned by Gemini.' },
        { status: 502 }
      );
    }

    return Response.json({
      success: true,
      audioBase64,
      mimeType: 'audio/wav',
      fileName: 'digital-sb-ai-voice.wav',
      voice,
    });
  } catch (error) {
    console.error('TTS server error:', error);

    return Response.json(
      { error: 'Something went wrong while generating audio.' },
      { status: 500 }
    );
  }
}
