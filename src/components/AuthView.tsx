
import React, { useState } from 'react';
import {
  signInWithEmail,
  registerWithEmail,
  verifyEmailOtp,
  resendEmailOtp,
} from '../lib/auth';

import {
  Mail,
  Lock,
  User,
  Phone,
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
  Loader2,
  ShieldCheck,
  KeyRound,
} from 'lucide-react';

interface AuthViewProps {
  onSuccess: () => void;
  initialMode?: 'login' | 'signup';
  onBackToHome?: () => void;
}

export function AuthView({
  onSuccess,
  initialMode = 'login',
  onBackToHome,
}: AuthViewProps) {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  const [showOtp, setShowOtp] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otp, setOtp] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleModeChange = (login: boolean) => {
    setIsLogin(login);
    setShowOtp(false);
    setError('');
    setMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    if (!isLogin) {
      if (!fullName.trim()) {
        setError('Please enter your full name.');
        return;
      }

      if (!phone.trim()) {
        setError('Please enter your phone number.');
        return;
      }

      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        const result = await signInWithEmail(email, password);

        if (result.error) throw result.error;

        if (result.session) {
          onSuccess();
        }
      } else {
        const result = await registerWithEmail(
          email,
          password,
          fullName,
          phone
        );

        if (result.error) throw result.error;

        if (result.session) {
          onSuccess();
        } else {
          setShowOtp(true);
          setMessage('A verification code has been sent to your email.');
        }
      }
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!/^\d{6}$/.test(otp.trim())) {
      setError('Please enter a valid 6-digit OTP.');
      return;
    }

    setLoading(true);

    try {
      const result = await verifyEmailOtp(email, otp);

      if (result.error) throw result.error;

      if (result.session) {
        onSuccess();
      } else {
        setError(
          'Verification completed, but no session was returned. Please log in.'
        );
      }
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'OTP verification failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const { error } = await resendEmailOtp(email);

      if (error) throw error;

      setMessage('A new verification code has been sent.');
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not resend OTP. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050816] flex items-center justify-center px-4 py-10 text-slate-100">
      <div className="w-full max-w-md">

        {onBackToHome && (
          <button
            type="button"
            onClick={onBackToHome}
            className="mb-5 text-sm text-cyan-400 hover:text-cyan-300 transition"
          >
            ← Back to Home
          </button>
        )}

        <div className="text-center mb-8">
          <div className="mx-auto mb-5 w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Sparkles size={32} className="text-white" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            DIGITAL SB <span className="text-cyan-400">AI AGENCY</span>
          </h1>

          <p className="text-slate-400 mt-3 text-sm">
            Your AI-powered business workspace
          </p>
        </div>

        <div className="bg-[#0b1224] border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">

          {!showOtp && (
            <>
              <div className="flex bg-slate-900 rounded-xl p-1 mb-7">
                <button
                  type="button"
                  onClick={() => handleModeChange(true)}
                  className={`flex-1 py-3 rounded-lg text-sm font-semibold transition ${
                    isLogin
                      ? 'bg-cyan-500 text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Login
                </button>

                <button
                  type="button"
                  onClick={() => handleModeChange(false)}
                  className={`flex-1 py-3 rounded-lg text-sm font-semibold transition ${
                    !isLogin
                      ? 'bg-cyan-500 text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Register
                </button>
              </div>

              <div className="mb-6">
                <h2 className="text-2xl font-bold">
                  {isLogin ? 'Welcome Back!' : 'Create Account'}
                </h2>

                <p className="text-slate-400 text-sm mt-2">
                  {isLogin
                    ? 'Sign in to continue to your workspace.'
                    : 'Join DIGITAL SB AI AGENCY today.'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                {!isLogin && (
                  <>
                    <div>
                      <label className="block text-sm text-slate-300 mb-2">
                        Full Name
                      </label>

                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={19} />
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Enter your full name"
                          autoComplete="name"
                          required
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3.5 pl-12 pr-4 text-white outline-none focus:border-cyan-400 transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-slate-300 mb-2">
                        Phone Number
                      </label>

                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={19} />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Enter your phone number"
                          autoComplete="tel"
                          required
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3.5 pl-12 pr-4 text-white outline-none focus:border-cyan-400 transition"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-sm text-slate-300 mb-2">
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={19} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3.5 pl-12 pr-4 text-white outline-none focus:border-cyan-400 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-slate-300 mb-2">
                    Password
                  </label>

                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={19} />

                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      autoComplete={isLogin ? 'current-password' : 'new-password'}
                      required
                      minLength={6}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3.5 pl-12 pr-12 text-white outline-none focus:border-cyan-400 transition"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-cyan-400"
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                {!isLogin && (
                  <div>
                    <label className="block text-sm text-slate-300 mb-2">
                      Confirm Password
                    </label>

                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={19} />

                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm your password"
                        autoComplete="new-password"
                        required
                        minLength={6}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3.5 pl-12 pr-12 text-white outline-none focus:border-cyan-400 transition"
                      />

                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-cyan-400"
                      >
                        {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                      </button>
                    </div>
                  </div>
                )}

                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-sm text-red-300">
                    {error}
                  </div>
                )}

                {message && (
                  <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3 text-sm text-emerald-300">
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-slate-950 font-bold py-4 rounded-xl transition disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Please wait...
                    </>
                  ) : (
                    <>
                      {isLogin ? 'Sign In' : 'Create Account'}
                      <ArrowRight size={19} />
                    </>
                  )}
                </button>
              </form>
            </>
          )}

          {showOtp && (
            <>
              <div className="mb-6">
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center mb-4">
                  <KeyRound size={28} className="text-cyan-400" />
                </div>

                <h2 className="text-2xl font-bold">
                  Verify Your Email
                </h2>

                <p className="text-slate-400 text-sm mt-2">
                  Enter the 6-digit verification code sent to {email}.
                </p>
              </div>

              <form onSubmit={handleVerifyOtp} className="space-y-5">
                <div>
                  <label className="block text-sm text-slate-300 mb-2">
                    6-Digit OTP
                  </label>

                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    value={otp}
                    onChange={(e) =>
                      setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))
                    }
                    placeholder="000000"
                    required
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl py-4 px-4 text-white text-center text-2xl tracking-[0.5em] outline-none focus:border-cyan-400 transition"
                  />
                </div>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-sm text-red-300">
                    {error}
                  </div>
                )}

                {message && (
                  <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3 text-sm text-emerald-300">
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-bold py-4 rounded-xl transition disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Verify OTP
                      <ArrowRight size={19} />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={loading}
                  className="w-full text-cyan-400 hover:text-cyan-300 text-sm font-semibold py-2 disabled:opacity-50"
                >
                  Resend verification code
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowOtp(false);
                    setOtp('');
                    setError('');
                    setMessage('');
                  }}
                  className="w-full text-slate-400 hover:text-white text-sm py-2"
                >
                  Back to registration
                </button>
              </form>
            </>
          )}

          <div className="mt-7 pt-6 border-t border-slate-800 flex items-center justify-center gap-2 text-xs text-slate-400">
            <ShieldCheck size={16} className="text-cyan-400" />
            Secure authentication powered by Supabase
          </div>
        </div>

        <p className="text-center text-xs text-slate-500 mt-6">
          © DIGITAL SB AI AGENCY. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default AuthView;
