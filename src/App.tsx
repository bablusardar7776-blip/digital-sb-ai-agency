
import React, { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';

import { AgencyProfile } from './types';
import { PRESET_AGENCIES } from './data/presets';

import { TopNav } from './components/TopNav';
import { AgencyStudioView } from './components/AgencyStudioView';
import { AgentLabView } from './components/AgentLabView';
import { ProposalGeneratorView } from './components/ProposalGeneratorView';
import { EconomicsView } from './components/EconomicsView';
import { PublicWebsiteView } from './components/PublicWebsiteView';
import { ExportKitModal } from './components/ExportKitModal';
import { AuthView } from './components/AuthView';
import { AIStudiosView } from './components/AIStudiosView';

import {
  getCurrentSession,
  onAuthStateChange,
  signOut
} from './lib/auth';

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

type AuthMode = 'login' | 'signup' | null;

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('studio');

  const [profile, setProfile] = useState<AgencyProfile>(
    PRESET_AGENCIES.digital_sb
  );

  const [showExportModal, setShowExportModal] = useState(false);

  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [logoutLoading, setLogoutLoading] = useState(false);

  const [authMode, setAuthMode] = useState<AuthMode>(null);

  useEffect(() => {
    let mounted = true;

    const unsubscribe = onAuthStateChange((newSession) => {
      if (mounted) {
        setSession(newSession);
        setAuthLoading(false);

        if (newSession) {
          setAuthMode(null);
        }
      }
    });

    getCurrentSession()
      .then((currentSession) => {
        if (mounted) {
          setSession(currentSession);
          setAuthLoading(false);
        }
      })
      .catch(() => {
        if (mounted) {
          setSession(null);
          setAuthLoading(false);
        }
      });

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  const handleAuthSuccess = async () => {
    try {
      const currentSession = await getCurrentSession();

      setSession(currentSession);

      if (currentSession) {
        setAuthMode(null);
      }
    } catch (error) {
      console.error('Session loading failed:', error);
    }
  };

  const handleLogout = async () => {
    setLogoutLoading(true);

    try {
      const result = await signOut();

      if (result.error) {
        throw result.error;
      }

      setSession(null);
      setAuthMode(null);
    } catch (error) {
      console.error('Logout failed:', error);
      alert('Logout failed. Please try again.');
    } finally {
      setLogoutLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#050816] flex items-center justify-center text-cyan-400">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-slate-400">
            Loading your workspace...
          </p>
        </div>
      </div>
    );
  }

  // Public website and authentication pages
  if (!session) {
    if (authMode !== null) {
      return (
        <AuthView
          initialMode={authMode}
          onSuccess={handleAuthSuccess}
          onBackToHome={() => setAuthMode(null)}
        />
      );
    }

    return (
      <PublicWebsiteView
        profile={profile}
        onBackToStudio={() => {}}
        publicMode={true}
        onLogin={() => setAuthMode('login')}
        onSignUp={() => setAuthMode('signup')}
      />
    );
  }

  // Existing authenticated dashboard
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">

      {activeTab !== 'website' && (
        <TopNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          agencyName={profile.name}
          logoUrl={profile.logoUrl}
          onDeploy={() => setShowExportModal(true)}
        />
      )}

      <main className="flex-1">

        {activeTab === 'studio' && (
          <AgencyStudioView
            profile={profile}
            setProfile={setProfile}
            onSwitchToLab={() => setActiveTab('agent-lab')}
            onSwitchToProposals={() => setActiveTab('proposals')}
          />
        )}

        {activeTab === 'agent-lab' && (
          <AgentLabView
            agencyName={profile.name}
            niche={profile.niche}
          />
        )}

        {activeTab === 'proposals' && (
          <ProposalGeneratorView profile={profile} />
        )}

        {activeTab === 'economics' && (
          <EconomicsView />
        )}

        {activeTab === 'website' && (
          <PublicWebsiteView
            profile={profile}
            onBackToStudio={() => setActiveTab('studio')}
          />
        )}

        {/* AI Voice & Audio Studio */}
        {activeTab === 'ai-voice' && (
          <AIStudiosView studio="ai-voice" />
        )}

        {/* AI Video Studio */}
        {activeTab === 'ai-video' && (
          <AIStudiosView studio="ai-video" />
        )}

        {/* AI Photo & Image Studio */}
        {activeTab === 'ai-photo' && (
          <AIStudiosView studio="ai-photo" />
        )}

        {/* AI App Builder Studio */}
        {activeTab === 'ai-app' && (
          <AIStudiosView studio="ai-app" />
        )}

      </main>

      <ExportKitModal
        profile={profile}
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
      />

      <button
        type="button"
        onClick={handleLogout}
        disabled={logoutLoading}
        className="fixed bottom-4 right-4 z-50 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-200 shadow-lg hover:border-cyan-400 hover:text-cyan-400 disabled:opacity-50"
      >
        {logoutLoading ? 'Signing out...' : 'Sign Out'}
      </button>

    </div>
  );
}
