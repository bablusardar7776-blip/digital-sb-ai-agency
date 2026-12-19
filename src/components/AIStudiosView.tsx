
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

  const handleFileUpload = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) setUploadedFile(file);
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
