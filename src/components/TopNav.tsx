
import React from 'react';
import {
  Sparkles,
  SlidersHorizontal,
  Bot,
  FileText,
  Calculator,
  Globe,
  AudioLines,
  Clapperboard,
  Images,
  AppWindow,
} from 'lucide-react';
import { AgencyLogo } from './AgencyLogo';

type ActiveTab =
  | 'studio'
  | 'agent-lab'
  | 'proposals'
  | 'economics'
  | 'website'
  | 'ai-voice'
  | 'ai-video'
  | 'ai-photo'
  | 'ai-app';

interface TopNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  agencyName: string;
  logoUrl?: string;
  onDeploy: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeTab,
  setActiveTab,
  agencyName,
  logoUrl,
  onDeploy,
}) => {
  const navItems: {
    id: ActiveTab;
    label: string;
    icon: React.ElementType;
    color: string;
  }[] = [
    {
      id: 'studio',
      label: 'Studio Builder',
      icon: SlidersHorizontal,
      color: 'text-slate-400',
    },
    {
      id: 'agent-lab',
      label: 'Agent Lab',
      icon: Bot,
      color: 'text-blue-400',
    },
    {
      id: 'proposals',
      label: 'Client Proposals',
      icon: FileText,
      color: 'text-emerald-400',
    },
    {
      id: 'economics',
      label: 'Economics & ROI',
      icon: Calculator,
      color: 'text-amber-400',
    },
    {
      id: 'website',
      label: 'Live Agency Site',
      icon: Globe,
      color: 'text-blue-400',
    },
    {
      id: 'ai-voice',
      label: 'AI Voice & Audio',
      icon: AudioLines,
      color: 'text-purple-400',
    },
    {
      id: 'ai-video',
      label: 'AI Video Studio',
      icon: Clapperboard,
      color: 'text-pink-400',
    },
    {
      id: 'ai-photo',
      label: 'AI Photo Studio',
      icon: Images,
      color: 'text-cyan-400',
    },
    {
      id: 'ai-app',
      label: 'AI App Builder',
      icon: AppWindow,
      color: 'text-orange-400',
    },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">

      {/* Main Navigation */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        {/* Agency Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('studio')}
            className="flex items-center gap-2 text-left font-bold tracking-tight text-white hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            <AgencyLogo
              logoUrl={logoUrl}
              agencyName={agencyName}
              size="md"
              showText={true}
              subtitle="Operating Studio"
            />
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex min-w-0 flex-1 items-center gap-1 overflow-x-auto text-xs font-medium text-slate-300">

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-2 py-2 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? item.id === 'website'
                      ? 'bg-blue-600/20 text-blue-300 font-semibold border border-blue-500/30'
                      : 'bg-slate-800 text-white font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <Icon className={`h-4 w-4 ${item.color}`} />
                <span>{item.label}</span>
              </button>
            );
          })}

        </nav>

        {/* Export Agency Kit */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onDeploy}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-500 active:scale-95 transition-all whitespace-nowrap shrink-0"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Export Agency Kit</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="flex md:hidden overflow-x-auto border-t border-slate-800/80 px-4 py-2 gap-2 text-xs">

        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveTab(item.id)}
            className={`px-3 py-1.5 rounded whitespace-nowrap shrink-0 transition-colors ${
              activeTab === item.id
                ? item.id === 'website'
                  ? 'bg-blue-600 text-white font-medium'
                  : 'bg-slate-800 text-white font-medium'
                : item.id === 'website'
                  ? 'text-blue-400'
                  : 'text-slate-400 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}

      </div>
    </header>
  );
};
