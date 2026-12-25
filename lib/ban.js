// lib/ban.js — cek akun yang diblokir admin
import { supabaseAdmin } from './supabase';

export async function isBanned(id) {
  if (!id) return false;
  const { data } = await supabaseAdmin.from('customers').select('is_banned').eq('id', id).maybeSingle();
  return !!data?.is_banned;
}

export async function isEmailBanned(email) {
  const clean = String(email || '').trim().toLowerCase();
  if (!clean) return false;
  const { data } = await supabaseAdmin.from('customers').select('id').eq('email', clean).eq('is_banned', true).limit(1);
  return !!data?.length;
}

export const BANNED_MSG = 'Akun kamu diblokir. Hubungi CS Zyfay.';
