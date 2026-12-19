
import type { AuthError, Session, User } from '@supabase/supabase-js';
import { supabase } from './supabase';

export interface AuthResult {
  user: User | null;
  session: Session | null;
  error: AuthError | null;
}

export async function registerWithEmail(
  email: string,
  password: string,
  fullName: string,
  phone: string
): Promise<AuthResult> {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: {
        full_name: fullName.trim(),
        phone: phone.trim(),
      },
    },
  });

  return {
    user: data.user,
    session: data.session,
    error,
  };
}

export async function verifyEmailOtp(
  email: string,
  token: string
): Promise<AuthResult> {
  const { data, error } = await supabase.auth.verifyOtp({
    email: email.trim(),
    token: token.trim(),
    type: 'signup',
  });

  return {
    user: data.user,
    session: data.session,
    error,
  };
}

export async function resendEmailOtp(email: string) {
  return await supabase.auth.resend({
    type: 'signup',
    email: email.trim(),
  });
}

export async function signInWithEmail(
  email: string,
  password: string
): Promise<AuthResult> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  return {
    user: data.user,
    session: data.session,
    error,
  };
}

export async function signOut(): Promise<{
  error: AuthError | null;
}> {
  const { error } = await supabase.auth.signOut();
  return { error };
}

export async function getCurrentSession(): Promise<Session | null> {
  const { data, error } = await supabase.auth.getSession();

  if (error) throw error;

  return data.session;
}

export function onAuthStateChange(
  callback: (session: Session | null) => void
) {
  const { data } = supabase.auth.onAuthStateChange(
    (_event, session) => callback(session)
  );

  return () => data.subscription.unsubscribe();
}
