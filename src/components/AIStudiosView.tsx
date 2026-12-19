
import React, { useState } from 'react';
import {
  AudioLines,
  Clapperboard,
  Images,
  AppWindow,
  Bot,
  Sparkles,
  Languages,
  Upload,
  Download,
  Play,
  MessageCircle,
  WandSparkles,
  History,
  Settings2,
  ImagePlus,
  Code2,
  Smartphone,
  Globe,
  Send,
  LockKeyhole,
  Volume2,
  Mic2,
} from 'lucide-react';

export type AIStudioTab =
  | 'ai-voice'
  | 'ai-video'
  | 'ai-photo'
  | 'ai-app';

interface AIStudiosViewProps {
  studio: AIStudioTab;
}

const studioConfig = {
  'ai-voice': {
    title: 'AI Voice & Audio Studio',
    subtitle: 'Create natural AI voices and professional audio in multiple languages.',
    icon: AudioLines,
    color: 'blue',
    features: [
      'Text to Voice',
      'Text to Audio',
      'Speech to Text',
      'AI Voiceover',
    ],
    placeholder: 'Write your text here to generate AI voice...',
    button: 'Generate Voice',
  },
  'ai-video': {
    title: 'AI Video Studio',
    subtitle: 'Turn your ideas and images into engaging AI videos.',
    icon: Clapperboard,
    color: 'purple',
    features: [
      'Text to Video',
      'Image to Video',
      'AI Video Generation',
    ],
    placeholder: 'Describe the video you want to create...',
    button: 'Generate Video',
  },
  'ai-photo': {
    title: 'AI Photo & Image Studio',
    subtitle: 'Create and transform images with AI.',
    icon: Images,
    color: 'emerald',
    features: [
      'Text to Image',
      'Image to Image',
      'Photo Generation',
    ],
    placeholder: 'Describe the image you want to create...',
    button: 'Generate Image',
  },
  'ai-app': {
    title: 'AI App Builder Studio',
    subtitle: 'Build Android apps, websites and web applications with AI.',
    icon: AppWindow,
    color: 'amber',
    features: [
      'Android App Builder',
      'Website Builder',
      'Web App Builder',
      'AI Coding Agent',
      'Source Code Export',
    ],
    placeholder: 'Describe the app or website you want to build...',
    button: 'Build with AI',
  },
};

const languages = [
  'বাংলা',
  'English',
  'Arabic',
  'Hindi',
  'Urdu',
  'Spanish',
  'French',
  'German',
  'Chinese',
  'Japanese',
  'Korean',
  'Portuguese',
  'Russian',
  'Turkish',
  'Italian',
];

const voicePresets = [
  'Female Natural',
  'Female Professional',
  'Female Soft & Gentle',
  'Female Energetic',
  'Female News Presenter',
  'Male Natural',
  'Male Deep Voice',
  'Male Professional',
  'Male Friendly',
  'Male News Presenter',
];

const voiceStyles = [
  'Professional',
  'Friendly',
  'Emotional',
  'News Presenter',
  'Storytelling',
  'Advertisement',
  'Calm',
  'Energetic',
];

const languageCodes: Record<string, string> = {
  বাংলা: 'bn-BD',
  English: 'en-US',
  Arabic: 'ar-SA',
  Hindi: 'hi-IN',
  Urdu: 'ur-PK',
  Spanish: 'es-ES',
  French: 'fr-FR',
  German: 'de-DE',
  Chinese: 'zh-CN',
  Japanese: 'ja-JP',
  Korean: 'ko-KR',
  Portuguese: 'pt-PT',
  Russian: 'ru-RU',
  Turkish: 'tr-TR',
  Italian: 'it-IT',
};

export const AIStudiosView: React.FC<AIStudiosViewProps> = ({
  studio,
}) => {
  const config = studioConfig[studio];
  const Icon = config.icon;

  const [language, setLanguage] = useState('বাংলা');
  const [prompt, setPrompt] = useState('');
  const [agentMessage, setAgentMessage] = useState('');
  const [selectedFeature, setSelectedFeature] = useState(
    config.features[0]
  );
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  // AI Voice settings
  const [voicePreset, setVoicePreset] = useState('Female Natural');
  const [voiceStyle, setVoiceStyle] = useState('Professional');
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);

  const handleFileUpload = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) setUploadedFile(file);
  };

  const handleVoicePreview = () => {
    if (!('speechSynthesis' in window)) {
      alert('Your browser does not support voice preview.');
      return;
    }

    window.speechSynthesis.cancel();

    const sampleText =
      prompt.trim() ||
      (language === 'বাংলা'
        ? 'সুপ্রিয় দর্শক, আপনাদের সবাইকে স্বাগতম। আজকের প্রধান সংবাদে আপনাদের স্বাগত জানাচ্ছি।'
        : 'Welcome. This is a sample voice preview for your selected AI voice.');

    const utterance = new SpeechSynthesisUtterance(sampleText);

    utterance.lang = languageCodes[language] || 'en-US';

    const voices = window.speechSynthesis.getVoices();

    const isFemale = voicePreset.toLowerCase().includes('female');
    const isMale = voicePreset.toLowerCase().includes('male');

    const languagePrefix = utterance.lang.split('-')[0];

    const matchingLanguageVoices = voices.filter((voice) =>
      voice.lang.toLowerCase().startsWith(languagePrefix.toLowerCase())
    );

    const genderTerms = isFemale
      ? /female|woman|zira|susan|samantha|victoria|karen|sara/i
      : /male|man|david|mark|daniel|james|alex/i;

    const matchingGenderVoice = matchingLanguageVoices.find((voice) =>
      genderTerms.test(voice.name)
    );

    const selectedVoice =
      matchingGenderVoice || matchingLanguageVoices[0];

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    const isNewsPresenter =
      voicePreset.includes('News Presenter') ||
      voiceStyle === 'News Presenter';

    utterance.rate = isNewsPresenter ? 0.92 : 1;
    utterance.pitch = isFemale ? 1.08 : isMale ? 0.88 : 1;

    utterance.onstart = () => setIsPreviewPlaying(true);
    utterance.onend = () => setIsPreviewPlaying(false);
    utterance.onerror = () => setIsPreviewPlaying(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleStopVoicePreview = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPreviewPlaying(false);
  };

  return (
    <div className="min-h-screen bg-[#050816] text-slate-100 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Studio Header */}
        <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-[#101b35] to-slate-950 p-6 sm:p-10">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <Icon className="h-9 w-9 text-cyan-400" />
              </div>

              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
                  DIGITAL SB AI AGENCY
                </p>
                <h1 className="text-2xl font-black sm:text-4xl">
                  {config.title}
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
                  {config.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-amber-400/20 bg-amber-400/10 px-4 py-3 text-xs text-amber-300">
              <LockKeyhole className="h-4 w-4" />
              AI API connection required
            </div>
          </div>
        </section>

        {/* Feature Selector */}
        <section>
          <div className="mb-4 flex items-center gap-2">
            <WandSparkles className="h-5 w-5 text-cyan-400" />
            <h2 className="text-lg font-bold">Choose Your AI Tool</h2>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
            {config.features.map((feature) => (
              <button
                key={feature}
                onClick={() => setSelectedFeature(feature)}
                className={`rounded-xl border p-4 text-left text-sm font-semibold transition-all ${
                  selectedFeature === feature
                    ? 'border-cyan-400 bg-cyan-400/10 text-cyan-300'
                    : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-600'
                }`}
              >
                <Sparkles className="mb-3 h-5 w-5" />
                {feature}
              </button>
            ))}
          </div>
        </section>

        {/* Main Workspace */}
        <div className="grid gap-6 lg:grid-cols-3">

          {/* Generate Panel */}
          <section className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Generation Workspace</h2>
              <Settings2 className="h-5 w-5 text-slate-400" />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300">
                <WandSparkles className="h-4 w-4 text-cyan-400" />
                Selected Tool
              </label>
              <div className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm">
                {selectedFeature}
              </div>
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300">
                <Languages className="h-4 w-4 text-cyan-400" />
                Select Language
              </label>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
              >
                {languages.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Voice Settings - Only AI Voice Studio */}
            {studio === 'ai-voice' && (
              <div className="space-y-5 rounded-xl border border-cyan-400/20 bg-slate-950 p-4">
                <div className="flex items-center gap-2">
                  <Mic2 className="h-5 w-5 text-cyan-400" />
                  <h3 className="font-bold text-white">
                    AI Voice Settings
                  </h3>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Select Voice
                  </label>
                  <select
                    value={voicePreset}
                    onChange={(e) => setVoicePreset(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
                  >
                    <optgroup label="Female Voices">
                      {voicePresets
                        .filter((voice) => voice.startsWith('Female'))
                        .map((voice) => (
                          <option key={voice} value={voice}>
                            {voice}
                          </option>
                        ))}
                    </optgroup>
                    <optgroup label="Male Voices">
                      {voicePresets
                        .filter((voice) => voice.startsWith('Male'))
                        .map((voice) => (
                          <option key={voice} value={voice}>
                            {voice}
                          </option>
                        ))}
                    </optgroup>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Voice Style
                  </label>
                  <select
                    value={voiceStyle}
                    onChange={(e) => setVoiceStyle(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
                  >
                    {voiceStyles.map((style) => (
                      <option key={style} value={style}>
                        {style}
                      </option>
                    ))}
                  </select>
                </div>

                {(voicePreset.includes('News Presenter') ||
                  voiceStyle === 'News Presenter') && (
                  <div className="rounded-lg border border-cyan-400/20 bg-cyan-400/5 p-3">
                    <p className="text-sm font-semibold text-cyan-300">
                      News Presenter Mode
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      Selected news presenter voice will use a slower
                      preview speed for a more formal news-reading feel.
                    </p>
                  </div>
                )}

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handleVoicePreview}
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 text-sm font-bold text-white transition hover:opacity-90"
                  >
                    <Volume2 className="h-4 w-4" />
                    Preview Voice
                  </button>

                  <button
                    type="button"
                    onClick={handleStopVoicePreview}
                    disabled={!isPreviewPlaying}
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:border-cyan-400 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Play className="h-4 w-4" />
                    Stop Preview
                  </button>
                </div>

                <p className="text-xs leading-5 text-slate-500">
                  Preview uses voices available in your device or browser.
                  Actual AI voice quality and professional news delivery
                  require an AI voice API connection.
                </p>
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Your Instructions / Prompt
              </label>

              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={config.placeholder}
                rows={7}
                className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 p-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-cyan-400"
              />
            </div>

            {(studio === 'ai-photo' || studio === 'ai-video' || studio === 'ai-app') && (
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Upload Reference File
                </label>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950 p-6 text-center hover:border-cyan-400">
                  <Upload className="mb-2 h-7 w-7 text-cyan-400" />
                  <span className="text-sm text-slate-300">
                    Choose a file from your device
                  </span>
                  <span className="mt-1 text-xs text-slate-500">
                    Select an image or supported reference file
                  </span>

                  <input
                    type="file"
                    accept={studio === 'ai-app' ? '.zip,.txt,.js,.tsx,.html,.css' : 'image/*'}
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                {uploadedFile && (
                  <p className="mt-2 text-xs text-emerald-400">
                    Selected: {uploadedFile.name}
                  </p>
                )}
              </div>
            )}

            <button
              type="button"
              disabled={!prompt.trim()}
              title="AI generation will be enabled after API integration"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-4 font-bold text-white opacity-60 cursor-not-allowed"
            >
              <Sparkles className="h-5 w-5" />
              {config.button}
              <LockKeyhole className="h-4 w-4" />
            </button>

            <p className="text-center text-xs text-amber-400">
              Generation will be activated after connecting the required AI service.
            </p>
          </section>

          {/* AI Agent Panel */}
          <aside className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-cyan-400/10 p-3">
                <Bot className="h-6 w-6 text-cyan-400" />
              </div>
              <div>
                <h2 className="font-bold">AI Studio Agent</h2>
                <p className="text-xs text-amber-400">
                  API connection pending
                </p>
              </div>
            </div>

            <div className="flex-1 space-y-4 rounded-xl bg-slate-950 p-4">
              <div className="flex gap-2">
                <Bot className="h-5 w-5 shrink-0 text-cyan-400" />
                <p className="text-sm leading-6 text-slate-300">
                  Hello! I am your {config.title} assistant.
                  Connect an AI service to activate intelligent
                  prompt suggestions and task assistance.
                </p>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-900 p-3">
                <p className="mb-1 text-xs text-slate-500">
                  Current language
                </p>
                <p className="text-sm font-semibold text-cyan-300">
                  {language}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <input
                value={agentMessage}
                onChange={(e) => setAgentMessage(e.target.value)}
                placeholder="Message your AI Agent..."
                disabled
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-400"
              />

              <button
                type="button"
                disabled
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-500"
              >
                <Send className="h-4 w-4" />
                Connect AI Agent
                <LockKeyhole className="h-3.5 w-3.5" />
              </button>
            </div>
          </aside>
        </div>

        {/* Output and History */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="mb-4 flex items-center gap-2">
              <Play className="h-5 w-5 text-cyan-400" />
              <h2 className="font-bold">Preview & Output</h2>
            </div>
            <div className="flex min-h-40 flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950 p-5 text-center">
              {studio === 'ai-voice' ? (
                <AudioLines className="mb-3 h-9 w-9 text-slate-600" />
              ) : studio === 'ai-video' ? (
                <Clapperboard className="mb-3 h-9 w-9 text-slate-600" />
              ) : studio === 'ai-photo' ? (
                <ImagePlus className="mb-3 h-9 w-9 text-slate-600" />
              ) : (
                <Code2 className="mb-3 h-9 w-9 text-slate-600" />
              )}
              <p className="text-sm text-slate-400">
                Your generated result will appear here.
              </p>
              <p className="mt-1 text-xs text-slate-600">
                No output generated yet.
              </p>
            </div>
            <button
              disabled
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700 px-4 py-3 text-sm text-slate-500"
            >
              <Download className="h-4 w-4" />
              Download Output
            </button>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="mb-4 flex items-center gap-2">
              <History className="h-5 w-5 text-cyan-400" />
              <h2 className="font-bold">Generation History</h2>
            </div>
            <div className="flex min-h-40 flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950 p-5 text-center">
              <History className="mb-3 h-8 w-8 text-slate-600" />
              <p className="text-sm text-slate-400">
                Your previous projects will appear here.
              </p>
              <p className="mt-1 text-xs text-slate-600">
                History storage will be connected later.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};
