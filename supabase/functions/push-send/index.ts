// 151.2 — دالة طرفية لإرسال إشعارات Web Push (Supabase Edge Function، Deno)
// النشر بأمرين من جهاز المالك:
//   1) supabase secrets set VAPID_PRIVATE=<المفتاح الخاص> VAPID_SUBJECT=mailto:<بريد المالك>
//   2) supabase functions deploy push-send
// المفتاح الخاص لا يُكتب في هذا المستودع إطلاقًا — يُولَّد بـ npx web-push generate-vapid-keys
// الحماية: الطلب يجب أن يحمل مفتاح الخدمة (service_role) في الترويسة Authorization.
// @ts-nocheck
import webpush from 'npm:web-push@3.6.7';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'POST only' }), { status: 405, headers: { ...CORS, 'Content-Type': 'application/json' } });
  }

  const adminKey = (globalThis as any).Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
  const auth = req.headers.get('Authorization') || '';
  if (!adminKey || auth !== 'Bearer ' + adminKey) {
    return new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401, headers: { ...CORS, 'Content-Type': 'application/json' } });
  }

  const priv = (globalThis as any).Deno.env.get('VAPID_PRIVATE') || '';
  const subject = (globalThis as any).Deno.env.get('VAPID_SUBJECT') || 'mailto:admin@example.com';
  const pub = 'BKH0sM_IHhbRf2Yqm7l3AvMKDd-jznskLDJTn1soDS0uEHDwPUjVugXR4XiymBvYRGabtPj0dWUEkyPWEBsFWGU';
  if (!priv) {
    return new Response(JSON.stringify({ error: 'VAPID_PRIVATE secret not set' }), { status: 500, headers: { ...CORS, 'Content-Type': 'application/json' } });
  }
  webpush.setVapidDetails(subject, pub, priv);

  let body: any = {};
  try { body = await req.json(); } catch (_) {}
  const title = String(body.title || 'منصة X');
  const payload = JSON.stringify({
    title,
    body: String(body.body || ''),
    url: String(body.url || 'https://kacemhammouali.github.io/X/'),
  });

  const { createClient } = await import('npm:@supabase/supabase-js@2');
  const sb = createClient(
    (globalThis as any).Deno.env.get('SUPABASE_URL') || '',
    adminKey,
  );
  const { data: subs, error } = await sb.from('push_subscriptions').select('user_id,sub');
  if (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { ...CORS, 'Content-Type': 'application/json' } });
  }

  let sent = 0, gone = 0, failed = 0;
  const dead: string[] = [];
  for (const row of subs || []) {
    try {
      await webpush.sendNotification(JSON.parse(row.sub), payload);
      sent++;
    } catch (e: any) {
      if (e && (e.statusCode === 404 || e.statusCode === 410)) { gone++; dead.push(row.user_id); }
      else failed++;
    }
  }
  if (dead.length) await sb.from('push_subscriptions').delete().in('user_id', dead);

  return new Response(JSON.stringify({ ok: true, sent, gone, failed }), {
    headers: { ...CORS, 'Content-Type': 'application/json' },
  });
});
