// Takviye listesi yorumu (karar 0062 Aşama F, "Listemi yorumla"). Uygulama listeyi, motorun doz kıyasını ve son 14
// günde işaretlenen gün sayısını POST eder; fonksiyon doğrular, günlük sınırı uygular, listedeki katalog kalemlerinin
// kaynaklarıyla Sonnet'e sorar, denetler ve `coach_supplement_reviews`'a yazar. Yalnız oturum açmış kullanıcı.
// Günlük sağlık değerleri gitmez; anahtar yalnız Supabase secrets'ta; liste günlüğe yazılmaz.

import Anthropic from 'npm:@anthropic-ai/sdk@0.128.0';
import { withSupabase } from 'npm:@supabase/server@1.9.0';

import { kbRules, kbSources } from '../_shared/coach/kb-data.ts';
import { forProfile } from '../_shared/coach/kb.ts';
import { readCoachEnv, readProfile, supabaseReviewStore } from '../_shared/coach/service.ts';
import { runReview } from '../_shared/coach/supplement-review.ts';

const fullKbData = { sources: kbSources, rules: kbRules };

export default {
  fetch: withSupabase({ auth: 'user' }, async (req, ctx) => {
    if (req.method !== 'POST') return Response.json({ error: 'method_not_allowed' }, { status: 405 });
    const userId = ctx.userClaims?.id;
    if (!userId || ctx.userClaims?.role !== 'authenticated') {
      return Response.json({ error: 'unauthorized' }, { status: 401 });
    }
    const env = readCoachEnv((key) => Deno.env.get(key));
    if (!env) return Response.json({ error: 'not_configured' }, { status: 503 });

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return Response.json({ error: 'invalid_body' }, { status: 400 });
    }

    // Takviye kapsamlı taban (katalog ve sayfa kuralları), kullanıcının profiline göre süzülmüş (karar 0061).
    const kb = forProfile(fullKbData, await readProfile(ctx.supabaseAdmin, userId), 'supplement');
    const client = new Anthropic({ apiKey: env.apiKey, ...(env.baseURL ? { baseURL: env.baseURL } : {}) });
    const result = await runReview({ userId, body, now: new Date() }, { store: supabaseReviewStore(ctx.supabaseAdmin), messages: client.beta.messages, kb });
    return Response.json(result.body, { status: result.httpStatus });
  }),
};
