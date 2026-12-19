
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

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Only POST requests are allowed.',
    });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: 'Gemini API key is not configured on the server.',
      });
    }

    const body =
      typeof req.body === 'string'
        ? JSON.parse(req.body)
        : req.body || {};

    const text = String(body.text || '').trim();
    const voicePreset = String(
      body.voicePreset || 'Female News Presenter'
    );
    const voiceStyle = String(
      body.voiceStyle || 'Professional'
    );

    if (!text) {
      return res.status(400).json({
        error: 'Please enter text to generate speech.',
      });
    }

    if (text.length > 5000) {
      return res.status(400).json({
        error: 'Text is too long. Maximum 5000 characters.',
      });
    }

    const voice = VOICE_MAP[voicePreset] || 'Kore';

    const isNewsPresenter =
      voicePreset.includes('News Presenter') ||
      voiceStyle === 'News Presenter';

    const style = isNewsPresenter
      ? 'Professional television news presenter. Confident broadcast delivery, clear Bengali pronunciation, natural pauses, steady pacing and polished newsroom tone.'
      : `${voiceStyle} speaking style. Use clear Bengali pronunciation, natural pauses and expressive but realistic delivery.`;

    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-tts:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text,
                  speechMetadata: {
                    style,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: {
                  voiceName: voice,
                },
              },
            },
          },
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error('Gemini TTS error:', result);

      return res.status(response.status).json({
        error:
          result.error?.message ||
          'Gemini voice generation failed.',
      });
    }

    const audioBase64 =
      result.candidates?.[0]?.content?.parts?.find(
        (part: any) => part.inlineData?.data
      )?.inlineData?.data;

    if (!audioBase64) {
      return res.status(502).json({
        error: 'No audio was returned by Gemini.',
      });
    }

    return res.status(200).json({
      success: true,
      audioBase64,
      mimeType: 'audio/wav',
      fileName: 'digital-sb-ai-voice.wav',
      voice,
    });
  } catch (error) {
    console.error('TTS server error:', error);

    return res.status(500).json({
      error: 'Something went wrong while generating audio.',
    });
  }
}
