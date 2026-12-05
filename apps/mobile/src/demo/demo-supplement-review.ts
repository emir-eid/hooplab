// Demo sporcunun "Listemi yorumla" yanıtı (karar 0022, 0062 Aşama F): önceden yazılmış, sentetik. API çağrılmaz.
// Cümleler kataloğun kaynaklı bulgularıyla aynı dayanakta; doz cümleleri "Takviye listen" belgesinin bloğuna alıntılı
// (demo listesindeki sıra: kreatin, D vitamini, kafein, magnezyum, katalog dışı). demo-supplement-review.test.ts
// kaynakları katalogla, sayıları blok metniyle karşılaştırır.

import type { AuditSentence } from '../../../../supabase/functions/_shared/coach/audit.ts';
import type { StoredSupplementReview } from '../../../../supabase/functions/_shared/coach/contract.ts';

const s = (text: string, sources: string[], numbers: string[] = []): AuditSentence => ({ text, numbers, sources });

export const demoSupplementReview: StoredSupplementReview = {
  status: 'answered',
  omitted: 0,
  sentences: [
    s('Kreatin, tekrarlı yüksek şiddetli eforların olduğu sporlarda yararı en iyi gösterilmiş takviyelerden biri.', ['maughan-2018', 'almeida-2026']),
    s('Kreatin dozun kaynaktaki aralıkta.', [], ['supplement.0']),
    s('D vitamini takviyesi düşük düzeyi düzeltir, ama sporcularda kas kuvvetine etkisi gösterilmedi.', ['zhang-2019']),
    s('Yarar eksiklik varsa beklenir; düzeyi kan testi gösterir, ölçüm için doktorunla konuş.', ['stojanovic-2021']),
    s('Kafein sprint, sıçrama ve çeviklikte küçük ile orta düzeyde yarar sağlıyor.', ['guest-2021', 'maughan-2018']),
    s('Kafein dozun kaynaktaki aralığın altında.', [], ['supplement.2']),
    s('Egzersiz sonrası alınan kafein uykuyu kötüleştirebilir.', ['zhang-2026b']),
    s('Magnezyum durumu iyi olan sporcularda kas kuvveti ve gücüne yararı görülmedi.', ['wang-2017', 'heffernan-2019']),
  ],
};
