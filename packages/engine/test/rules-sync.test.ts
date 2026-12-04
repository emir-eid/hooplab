// Motor sabitleri research/rules ile ve veritabanı CHECK'leriyle aynı mı?
// Kural dosyası veya migration değişip motor değişmezse (ya da tersi) bu test kırılır.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

import {
  bodyRegions,
  carbTargets,
  dayTypes,
  fluidEntryLimits,
  fluidQuickAddMl,
  fluidTargetRule,
  gainNoteRule,
  highDayRule,
  inferDayType,
  matchDayRule,
  arrivalRule,
  jetLagRule,
  travelFatigueRule,
  tripOffsetLimits,
  matchNapRule,
  postMatchRule,
  preMatchMealRule,
  venues,
  mealLimits,
  mealSlots,
  portionMultipliers,
  lossNoteRule,
  proteinTarget,
  sweatInputLimits,
  weightLimits,
  checkinBaseline,
  durationLimits,
  energyRule,
  energyRuleApple,
  stepsRule,
  weeklyActivityRule,
  dayStatusRuleApple,
  recoveryBySource,
  respirationNightRule,
  nightRhrRule,
  nightSpo2Rule,
  skinTempRule,
  sessionLoad,
  targetWeightDays,
  wellnessTotalRange,
  contentTags,
  defaultContentTags,
  modeledRegions,
  notModeledRegions,
  painMonitoringRule,
  regionComparison,
  regionWindow,
  sessionKinds,
  tagRegions,
  dayStatusRule,
  hrvTransform,
  heartRateMetric,
  loadEwma,
  loadRatioRule,
  loadSpikeRule,
  loadWeek,
  monotonyRule,
  painScale,
  recoveryBand,
  recoveryMinValues,
  rpeAnchors,
  rpeScale,
  shortSleep,
  wellnessItems,
  wellnessScale,
} from '../src/index.ts';
import { cycleIrregularRule, cycleNoteRule, cyclePhaseRule } from '../src/cycle.ts';

const read = (rel: string) => readFileSync(new URL(rel, import.meta.url), 'utf8');

interface Rule {
  id: string;
  value: Record<string, unknown>;
  profile?: { source?: string[] };
}
function rule(file: string, id: string): Rule {
  const doc = JSON.parse(read(`../../../research/rules/${file}`)) as { rules: Rule[] };
  const found = doc.rules.find((r) => r.id === id);
  assert.ok(found, `${file} → ${id} yok`);
  return found;
}

const migrationsDir = new URL('../../../supabase/migrations/', import.meta.url);
const migrations = readdirSync(migrationsDir)
  .filter((f) => f.endsWith('.sql'))
  .map((f) => readFileSync(new URL(f, migrationsDir), 'utf8'))
  .join('\n');

test('check-in ölçeği kuralla aynı', () => {
  const { value } = rule('iyi-olus.json', 'checkin-olcek');
  assert.equal(value.items, wellnessItems.length);
  assert.equal(value.min, wellnessScale.min);
  assert.equal(value.max, wellnessScale.max);
  assert.equal(value.step, wellnessScale.step);
  assert.equal(value.total_min, wellnessTotalRange.min);
  assert.equal(value.total_max, wellnessTotalRange.max);
});

test('RPE ölçeği ve çapaları kuralla aynı', () => {
  const { value } = rule('yuk.json', 'seans-rpe-olcek');
  assert.equal(value.min, rpeScale.min);
  assert.equal(value.max, rpeScale.max);
  assert.deepEqual(value.anchors, [...rpeAnchors]);
  assert.equal(rule('yuk.json', 'seans-yuku').value.formula, 'rpe * duration_min');
  assert.equal(sessionLoad(6, 90), 6 * 90);
});

test('ağrı ölçeği kuralla aynı', () => {
  const { value } = rule('agri.json', 'agri-olcek');
  assert.equal(value.min, painScale.min);
  assert.equal(value.max, painScale.max);
});

test('toparlanma bandı, veri yeterliliği ve uyku eşiği kuralla aynı', () => {
  assert.equal(rule('toparlanma.json', 'hrv-olcu').value.transform, hrvTransform);
  const band = rule('toparlanma.json', 'toparlanma-bant').value;
  assert.equal(band.rolling_days, recoveryBand.rollingDays);
  assert.equal(band.baseline_days, recoveryBand.baselineDays);
  assert.equal(band.sd_multiplier, recoveryBand.sdMultiplier);
  const min = rule('toparlanma.json', 'toparlanma-veri-yeterliligi').value;
  assert.equal(min.rolling_min_values, recoveryMinValues.rolling);
  assert.equal(min.baseline_min_values, recoveryMinValues.baseline);
  const sleep = rule('toparlanma.json', 'uyku-kisa').value;
  assert.equal(sleep.min_hours, shortSleep.minHours);
  assert.equal(sleep.rolling_nights, shortSleep.rollingNights);
});

test('solunum bandı, tek gece notu ve check-in kişisel kıyası kuralla aynı (karar 0028)', () => {
  const band = rule('toparlanma.json', 'solunum-bant').value;
  assert.equal(band.rolling_days, recoveryBand.rollingDays);
  assert.equal(band.baseline_days, recoveryBand.baselineDays);
  assert.equal(band.sd_multiplier, recoveryBand.sdMultiplier);
  assert.equal(band.in_day_status, false);
  const night = rule('toparlanma.json', 'solunum-tek-gece').value;
  assert.equal(night.above_baseline_mean, respirationNightRule.aboveBaselineMean);
  assert.equal(night.baseline_days, recoveryBand.baselineDays);
  const checkin = rule('iyi-olus.json', 'checkin-kisisel').value;
  assert.equal(checkin.baseline_days, checkinBaseline.baselineDays);
  assert.equal(checkin.min_values, checkinBaseline.minValues);
  assert.equal(checkin.z_note_max, checkinBaseline.zNoteMax);
  assert.equal(checkin.sd, 'sample');
  assert.equal(checkin.in_day_status, false);
});

test('beslenme hedefleri ve ter testi kuralla aynı (karar 0029)', () => {
  const carbs = rule('beslenme.json', 'karbonhidrat-gun-tipi').value;
  for (const t of dayTypes) assert.deepEqual(carbs[t], [...carbTargets[t]], t);
  assert.equal(carbs.high_when_minutes_at_least, highDayRule.minutesAtLeast);
  assert.equal(carbs.weight_days, targetWeightDays);
  assert.deepEqual(carbs.match_when_kind, [...matchDayRule.kinds]);
  assert.deepEqual(carbs.match_day_offsets, [...matchDayRule.offsets]);
  const protein = rule('beslenme.json', 'protein-gunluk').value;
  assert.deepEqual(protein.range, [...proteinTarget.range]);
  assert.equal(protein.per_meal, proteinTarget.perMeal);
  assert.deepEqual(protein.meal_interval_hours, [...proteinTarget.mealIntervalHours]);
  assert.equal(protein.no_added_gain_above, proteinTarget.noAddedGainAbove);
  const ea = rule('beslenme.json', 'enerji-yeterliligi').value;
  assert.equal(ea.computed, false);
  assert.equal(ea.alert, false);
  assert.equal(rule('hidrasyon.json', 'kilo-kaybi-notu').value.loss_percent_min, lossNoteRule.lossPercentMin);
  assert.equal(rule('hidrasyon.json', 'kilo-artisi-notu').value.gain_kg_above, gainNoteRule.gainKgAbove);
  const fluid = rule('hidrasyon.json', 'sivi-hedefi').value;
  assert.equal(fluid.short_recovery_hours_below, fluidTargetRule.shortRecoveryHoursBelow);
  assert.deepEqual(fluid.liters_per_kg_lost, [...fluidTargetRule.litersPerKgLost]);
  assert.equal(rule('hidrasyon.json', 'ter-orani').value.urine_default, 0);
});

test('veritabanındaki kilo, gün tipi ve ter testi giriş aralıkları motorla aynı', () => {
  assert.match(migrations, new RegExp(`weight_kg between ${weightLimits.min} and ${weightLimits.max}`));
  assert.match(migrations, new RegExp(`sweat_pre_kg between ${weightLimits.min} and ${weightLimits.max}`));
  assert.match(migrations, new RegExp(`sweat_fluid_l between 0 and ${sweatInputLimits.fluidMaxL}`));
  assert.match(migrations, new RegExp(`sweat_urine_l between 0 and ${sweatInputLimits.urineMaxL}`));
  const m = [...migrations.matchAll(/check \(day_type in \(([^)]*)\)\)/g)].at(-1);
  assert.ok(m, 'day_type CHECK bulunamadı');
  assert.deepEqual([...m[1]!.matchAll(/'([a-z_]+)'/g)].map((x) => x[1]), [...dayTypes]);
});

test('öğün kaydı kuralla ve veritabanıyla aynı (karar 0030)', () => {
  const list = rule('beslenme.json', 'ogun-besin-listesi').value;
  assert.deepEqual(list.multipliers, [...portionMultipliers]);
  assert.equal(list.foods_file, 'research/foods/foods.json');
  assert.equal(list.energy, false);
  assert.equal(list.ai_estimate, false);
  const cmp = rule('beslenme.json', 'alim-hedef-kiyasi').value;
  assert.equal(cmp.risk_color, false);
  assert.equal(cmp.category_color, true);
  assert.equal(cmp.alert, false);
  assert.equal(cmp.per_meal_dose_from, 'protein-gunluk');
  assert.equal(rule('beslenme.json', 'enerji-yeterliligi').value.intake_based_note, false);

  const m = migrations.match(/check \(slot in \(([^)]*)\)\)/);
  assert.ok(m, 'meals.slot CHECK bulunamadı');
  assert.deepEqual([...m[1]!.matchAll(/'([a-z_]+)'/g)].map((x) => x[1]), [...mealSlots]);
  for (const fragment of [
    `'portions')::numeric in (${portionMultipliers.join(', ')})`,
    `jsonb_array_length(items) between 1 and ${mealLimits.items}`,
    `'carbs_g')::numeric between 0 and ${mealLimits.customGramsMax}`,
    `'protein_g')::numeric between 0 and ${mealLimits.customGramsMax}`,
    `length(e.item ->> 'label'), 0) <= ${mealLimits.labelMax}`,
  ]) {
    assert.ok(migrations.includes(fragment), `migration'da yok: ${fragment}`);
  }
});

test('su kaydı kuralla ve veritabanıyla aynı (karar 0031)', () => {
  const v = rule('hidrasyon.json', 'sivi-alim-kaydi').value;
  assert.equal(v.daily_target, null);
  assert.equal(v.alert, false);
  assert.deepEqual(v.quick_add_ml, [...fluidQuickAddMl]);
  assert.ok(migrations.includes(`volume_ml between ${fluidEntryLimits.minMl} and ${fluidEntryLimits.maxMl}`));
});

test('günün durumu birleşimi kuralla aynı', () => {
  const { value } = rule('toparlanma.json', 'gunun-durumu');
  assert.deepEqual(value.recover_when_all, [...dayStatusRule.recoverWhenAll]);
  assert.deepEqual(value.caution_when_any, [...dayStatusRule.cautionWhenAny]);
  assert.deepEqual(value.note_only, [...dayStatusRule.noteOnly]);
  assert.equal(rule('toparlanma.json', 'nabiz-olcu').value.metric, heartRateMetric);
  assert.deepEqual(value.requires, [dayStatusRule.requires]);
});

// Karar 0061: kaynağa göre kural sürümleri. Motorun seçtiği her ölçü ve durum birleşimi, o profile bağlı kuralla aynı.
test('profil sürümleri: motorun kaynağa göre seçimi kurallarla ve profil alanıyla aynı', () => {
  const requiresOf = { hrv: 'hrv', heart_rate: 'sleep_hr' } as const;
  const ids = {
    google_health: { hrv: 'hrv-olcu', hr: 'nabiz-olcu', status: 'gunun-durumu' },
    apple_health: { hrv: 'hrv-olcu-apple', hr: 'nabiz-olcu-apple', status: 'gunun-durumu-apple' },
  } as const;
  for (const source of ['google_health', 'apple_health'] as const) {
    const engine = recoveryBySource[source];
    const hrv = rule('toparlanma.json', ids[source].hrv);
    const hr = rule('toparlanma.json', ids[source].hr);
    const status = rule('toparlanma.json', ids[source].status);
    for (const r of [hrv, hr, status]) assert.deepEqual(r.profile?.source, [source], `${r.id} profili`);
    assert.equal(hrv.value.metric, engine.hrvMetric, source);
    assert.equal(hrv.value.transform, engine.hrvTransform, source);
    assert.equal(hrv.value.estimate === true, engine.hrvEstimate, source);
    assert.equal(hr.value.metric, engine.heartRateMetric, source);
    assert.deepEqual(status.value.requires, [requiresOf[engine.dayStatus.requires]], source);
    assert.deepEqual(status.value.recover_when_all, [...engine.dayStatus.recoverWhenAll], source);
    assert.deepEqual(status.value.caution_when_any, [...engine.dayStatus.cautionWhenAny], source);
    assert.deepEqual(status.value.note_only, [...engine.dayStatus.noteOnly], source);
  }
  assert.equal(recoveryBySource.apple_health.dayStatus, dayStatusRuleApple);
});

test('antrenman yükü pencereleri ve eşikleri kuralla aynı', () => {
  assert.equal(rule('yuk.json', 'yuk-gunluk').value.rest_day_value, 0);
  const week = rule('yuk.json', 'yuk-haftalik').value;
  assert.equal(week.week_days, loadWeek.days);
  assert.equal(week.average_weeks, loadWeek.averageWeeks);
  const ewma = rule('yuk.json', 'yuk-ewma').value;
  assert.equal(ewma.acute_n, loadEwma.acuteN);
  assert.equal(ewma.chronic_n, loadEwma.chronicN);
  assert.equal(ewma.lambda, '2/(N+1)');
  assert.equal(rule('yuk.json', 'yuk-orani').value.min_history_days, loadRatioRule.minHistoryDays);
  assert.equal(rule('yuk.json', 'yuk-artis-notu').value.ratio_min, loadSpikeRule.ratioMin);
  const mono = rule('yuk.json', 'yuk-monotonluk').value;
  assert.equal(mono.window_days, monotonyRule.windowDays);
  assert.equal(mono.sd, 'sample');
  assert.equal(mono.threshold, null);
});

test('veritabanı CHECK aralıkları motorla aynı', () => {
  for (const item of wellnessItems) {
    assert.match(migrations, new RegExp(`${item} smallint not null check \\(${item} between ${wellnessScale.min} and ${wellnessScale.max}\\)`), item);
  }
  assert.match(migrations, new RegExp(`rpe between ${rpeScale.min} and ${rpeScale.max}`));
  assert.match(migrations, new RegExp(`duration_min between ${durationLimits.min} and ${durationLimits.max}`));
  assert.match(migrations, new RegExp(`pain between ${painScale.min} and ${painScale.max}`));
});

test('kas / tendon etiketleri, eşleme, pencereler ve ağrı izleme kuralla aynı', () => {
  const tags = rule('bolge.json', 'bolge-icerik-etiketleri').value;
  assert.deepEqual(tags.tags, [...contentTags]);
  assert.deepEqual(tags.defaults_by_kind, Object.fromEntries(Object.entries(defaultContentTags).map(([k, v]) => [k, [...v]])));
  const map = rule('bolge.json', 'bolge-esleme').value;
  const { not_modeled, ...byTag } = map;
  assert.deepEqual(byTag, Object.fromEntries(Object.entries(tagRegions).map(([k, v]) => [k, [...v]])));
  assert.deepEqual(not_modeled, [...notModeledRegions]);
  const win = rule('bolge.json', 'bolge-toparlanma-penceresi').value;
  assert.equal(win.tendon_hours, regionWindow.tendonHours);
  assert.equal(win.muscle_hours, regionWindow.muscleHours);
  assert.deepEqual(win.tendon_regions, [...regionWindow.tendonRegions]);
  assert.deepEqual(win.muscle_regions, [...regionWindow.muscleRegions]);
  assert.deepEqual([...(win.tendon_regions as string[]), ...(win.muscle_regions as string[])].sort(), [...modeledRegions].sort());
  const load = rule('bolge.json', 'bolge-yuku').value;
  assert.equal(load.comparison_days, regionComparison.days);
  assert.equal(load.threshold, null);
  assert.equal(rule('bolge.json', 'bolge-agri-izleme').value.max_nrs, painMonitoringRule.maxNrs);
});

test('veritabanındaki seans türleri ve içerik etiketleri motorla aynı', () => {
  const kinds = [...migrations.matchAll(/check \(kind in \(([^)]*)\)\)/g)].at(-1);
  assert.ok(kinds, 'kind CHECK bulunamadı');
  assert.deepEqual([...kinds[1]!.matchAll(/'([a-z_]+)'/g)].map((x) => x[1]).sort(), [...sessionKinds].sort());
  const tags = migrations.match(/content_tags <@ array\[([^\]]*)\]/);
  assert.ok(tags, 'content_tags CHECK bulunamadı');
  assert.deepEqual([...tags[1]!.matchAll(/'([a-z_]+)'/g)].map((x) => x[1]), [...contentTags]);
});

test('veritabanındaki bölge listesi motorla aynı', () => {
  const m = migrations.match(/check \(region in \(([^)]*)\)\)/);
  assert.ok(m, 'region CHECK bulunamadı');
  const dbRegions = [...m[1]!.matchAll(/'([a-z_]+)'/g)].map((x) => x[1]);
  assert.deepEqual(dbRegions, [...bodyRegions]);
});

test('maç günü ve çevresi kuralla aynı (karar 0036, 0046)', () => {
  assert.equal(inferDayType([], { today: true }), rule('mac.json', 'mac-gunu').value.day_type);
  const before = rule('mac.json', 'mac-oncesi-gun').value;
  const after = rule('mac.json', 'mac-sonrasi').value;
  assert.equal(inferDayType([], { adjacent: true }), before.day_type);
  assert.equal(inferDayType([], { adjacent: true }), after.day_type);
  assert.deepEqual([before.day_offset, 0, after.day_offset], [...matchDayRule.offsets]);
  const meal = rule('mac.json', 'mac-oncesi-ogun').value;
  assert.deepEqual(meal.meal_hours_before, [...preMatchMealRule.mealHoursBefore]);
  assert.deepEqual(meal.meal_carbs_per_kg, [...preMatchMealRule.mealCarbsPerKg]);
  assert.deepEqual(meal.fluid_hours_before, [...preMatchMealRule.fluidHoursBefore]);
  assert.deepEqual(meal.fluid_ml_per_kg, [...preMatchMealRule.fluidMlPerKg]);
  const nap = rule('mac.json', 'mac-gunu-sekerleme').value;
  assert.deepEqual(nap.minutes, [...matchNapRule.minutes]);
  assert.deepEqual(nap.window, [...matchNapRule.window]);
  assert.equal(nap.wake_before_hours, matchNapRule.wakeBeforeHours);
  assert.equal(after.night_start, postMatchRule.nightStart);
  assert.deepEqual(after.sleep_shorter_min, postMatchRule.sleepShorterMin);
  assert.equal(after.post_carbs_per_kg_per_hour, postMatchRule.postCarbsPerKgPerHour);
  assert.equal(after.post_carbs_hours, postMatchRule.postCarbsHours);
  assert.deepEqual(after.performance_hours, [...postMatchRule.performanceHours]);
  assert.deepEqual(after.soreness_hours, [...postMatchRule.sorenessHours]);
  const m = migrations.match(/check \(venue in \(([^)]*)\)\)/);
  assert.ok(m, 'match_days.venue CHECK yok');
  assert.deepEqual([...m[1]!.matchAll(/'([a-z_]+)'/g)].map((x) => x[1]), [...venues]);
});

test('seyahat ve jet lag kuralla aynı (karar 0047)', () => {
  const fatigue = rule('seyahat.json', 'seyahat-yorgunlugu').value;
  assert.equal(fatigue.caffeine_before_sleep_hours, travelFatigueRule.caffeineBeforeSleepHours);
  assert.equal(fatigue.alcohol, travelFatigueRule.alcohol);
  const lag = rule('seyahat.json', 'jet-lag-uyum').value;
  assert.equal(lag.min_time_zones, jetLagRule.minTimeZones);
  assert.deepEqual(lag.hours_per_day, jetLagRule.hoursPerDay);
  assert.equal(lag.east_delay_above_hours, jetLagRule.eastDelayAboveHours);
  const arrival = rule('seyahat.json', 'jet-lag-varis').value;
  assert.equal(arrival.first_hours, arrivalRule.firstHours);
  assert.deepEqual(arrival.pre_shift_min_per_day, [...arrivalRule.preShiftMinPerDay]);
  assert.deepEqual(arrival.pre_shift_days, [...arrivalRule.preShiftDays]);
  assert.match(migrations, new RegExp(`offset_hours between ${tripOffsetLimits.min} and ${tripOffsetLimits.max}`));
});

test('gece işaretleri kuralla aynı (karar 0039)', () => {
  const rhr = rule('hastalik-isaretleri.json', 'gece-nabzi-yuksek').value;
  assert.equal(rhr.above_baseline_median, nightRhrRule.aboveBaselineMedian);
  assert.equal(rhr.consecutive_nights, nightRhrRule.consecutiveNights);
  assert.equal(rhr.baseline_days, nightRhrRule.baselineDays);
  assert.equal(rhr.min_baseline_nights, nightRhrRule.minBaselineNights);
  assert.equal(rhr.in_day_status, false);
  const spo2 = rule('hastalik-isaretleri.json', 'gece-spo2-dusuk').value;
  assert.equal(spo2.below_pct, nightSpo2Rule.belowPct);
  assert.equal(spo2.below_baseline_median, nightSpo2Rule.belowBaselineMedian);
  assert.equal(spo2.nights_required, nightSpo2Rule.nightsRequired);
  assert.equal(spo2.nights_window, nightSpo2Rule.nightsWindow);
  assert.equal(spo2.baseline_days, nightSpo2Rule.baselineDays);
  assert.equal(spo2.min_baseline_nights, nightSpo2Rule.minBaselineNights);
  assert.equal(spo2.in_day_status, false);
  const skin = rule('hastalik-isaretleri.json', 'cilt-sicakligi-yuksek').value;
  assert.equal(skin.above_baseline, skinTempRule.aboveBaseline);
  assert.equal(skin.consecutive_nights, skinTempRule.consecutiveNights);
  assert.equal(skin.in_day_status, false);
  assert.equal(rule('hastalik-isaretleri.json', 'hastalik-isareti-yonlendirme').value.in_day_status, false);
});

test('yakılan enerji kuralla aynı (karar 0043)', () => {
  const shown = rule('enerji.json', 'enerji-gosterim').value;
  assert.equal(shown.round_kcal, energyRule.roundKcal);
  assert.equal(shown.average_days, energyRule.averageDays);
  assert.equal(shown.hourly_days_back, energyRule.hourlyDaysBack);
  const est = rule('enerji.json', 'enerji-harcamasi-tahmin').value;
  assert.deepEqual(est.typical_error_pct, [...energyRule.typicalErrorPct]);
  assert.equal(est.in_day_status, false);
  assert.equal(est.compared_with_intake, false);
  const apple = rule('enerji.json', 'enerji-harcamasi-tahmin-apple').value;
  assert.equal(apple.mape_above_pct, energyRuleApple.mapeAbovePct);
  assert.equal(apple.in_day_status, false);
  assert.equal(apple.compared_with_intake, false);
});

test('aktivite: adım ve haftalık aktivite kuralla aynı (karar 0061 sıra 6)', () => {
  const steps = rule('aktivite.json', 'adim-gunluk');
  assert.deepEqual(steps.profile, { sport: ['fitness'] });
  assert.equal(steps.value.average_days, stepsRule.averageDays);
  assert.equal(steps.value.reference_steps, stepsRule.referenceSteps);
  assert.deepEqual(steps.value.plateau_under_60, [...stepsRule.plateauUnder60]);
  assert.deepEqual(steps.value.plateau_60_plus, [...stepsRule.plateau60Plus]);
  assert.equal(steps.value.target, null);
  assert.equal(steps.value.alert, false);
  const week = rule('aktivite.json', 'haftalik-aktivite');
  assert.deepEqual(week.profile, { sport: ['fitness'] });
  assert.deepEqual(week.value.moderate_minutes, [...weeklyActivityRule.moderateMinutes]);
  assert.deepEqual(week.value.vigorous_minutes, [...weeklyActivityRule.vigorousMinutes]);
  assert.equal(week.value.strength_days_min, weeklyActivityRule.strengthDaysMin);
  assert.deepEqual(week.value.moderate_rpe, [...weeklyActivityRule.moderateRpe]);
  assert.equal(week.value.vigorous_rpe_min, weeklyActivityRule.vigorousRpeMin);
  assert.equal(week.value.strength_rpe_min, weeklyActivityRule.strengthRpeMin);
  assert.equal(week.value.same_muscle_rest_hours, weeklyActivityRule.sameMuscleRestHours);
  assert.deepEqual(week.value.aerobic_kinds, [...weeklyActivityRule.aerobicKinds]);
  assert.deepEqual(week.value.strength_kinds, [...weeklyActivityRule.strengthKinds]);
  assert.equal(week.value.combine_moderate_vigorous, false);
});

// Karar 0061 sıra 4: spor sürümleri. Motorun fitness sabitleri -fitness kurallarıyla aynı; sahibininkiler değişmedi.
test('fitness sürümleri: karbonhidrat, yük notu, etiketler, bölge eşlemesi ve uyku kuralla aynı', async () => {
  const e = await import('../src/index.ts');
  const carbs = rule('beslenme.json', 'karbonhidrat-gun-tipi-fitness').value;
  assert.deepEqual(carbs.rest, e.carbTargetsFitness.rest);
  assert.deepEqual(carbs.training, e.carbTargetsFitness.training);
  assert.deepEqual(carbs.high, e.carbTargetsFitness.high);
  assert.equal(carbs.high_when_minutes_at_least, e.highDayRuleFitness.minutesAtLeast);
  assert.equal('match' in carbs, false);
  assert.deepEqual([...e.fitnessDayTypes], ['rest', 'training', 'high']);

  assert.equal(rule('yuk.json', 'yuk-artis-notu-fitness').value.shown, false);
  assert.equal(e.loadSpikeBySport.fitness, null);
  assert.equal(e.loadSpikeBySport.basketbol, e.loadSpikeRule);

  const tags = rule('bolge.json', 'bolge-icerik-etiketleri-fitness').value;
  assert.deepEqual(tags.tags, [...e.contentTagsBySport.fitness]);
  for (const [kind, list] of Object.entries(tags.defaults_by_kind as Record<string, string[]>)) {
    assert.deepEqual(list, [...e.defaultContentTagsFitness[kind as keyof typeof e.defaultContentTagsFitness]], kind);
    assert.ok(e.sessionKindsBySport.fitness.includes(kind as never), kind);
  }
  const map = rule('bolge.json', 'bolge-esleme-fitness').value;
  for (const tag of e.contentTagsBySport.fitness) assert.deepEqual(map[tag], [...e.tagRegions[tag]], tag);

  const sleep = rule('toparlanma.json', 'uyku-kisa-fitness').value;
  assert.equal(sleep.min_hours, e.shortSleep.minHours);
  assert.equal(sleep.rolling_nights, e.shortSleep.rollingNights);
});

test('fitness gün tipi: maç bilgisi ve maç seansı gün tipini değiştirmez; 120 dk yoğun', async () => {
  const e = await import('../src/index.ts');
  assert.equal(e.inferDayType([{ kind: 'game', durationMin: 60 }], { today: true }, 'fitness'), 'training');
  assert.equal(e.inferDayType([], { adjacent: true }, 'fitness'), 'rest');
  assert.equal(e.inferDayType([{ kind: 'strength', durationMin: 120 }], {}, 'fitness'), 'high');
  assert.equal(e.inferDayType([{ kind: 'strength', durationMin: 119 }], {}, 'fitness'), 'training');
  assert.equal(e.inferDayType([{ kind: 'strength', durationMin: 120 }], {}), 'training', 'sahibinde 180 dk');
  assert.deepEqual(e.nutritionTargets('training', 80, 'fitness').carbsG, [240, 400]);
  assert.deepEqual(e.nutritionTargets('training', 80).carbsG, [400, 560]);
});

// Karar 0061 sıra 5: döngü kuralları motorla, evreler veritabanı CHECK'iyle aynı; üç kural da yalnız Apple · kadın profilinde.
test('döngü: evre, not ve düzensiz kuralları motorla aynı', () => {
  const evre = rule('dongu.json', 'dongu-evre').value as Record<string, unknown>;
  const range = (r: { from: number; to: number }) => ({ from: r.from, to: r.to });
  assert.equal(evre.estimate, cyclePhaseRule.estimate);
  assert.deepEqual(evre.phases, [...cyclePhaseRule.phases]);
  assert.equal(evre.onset_gap_days, cyclePhaseRule.onsetGapDays);
  assert.deepEqual(evre.menstrual_days, range(cyclePhaseRule.menstrualDays));
  assert.deepEqual(evre.forward_follicular_days, range(cyclePhaseRule.forwardFollicularDays));
  assert.deepEqual(evre.luteal_days_before_next, range(cyclePhaseRule.lutealDaysBeforeNext));
  assert.deepEqual(evre.premenstrual_days_before_next, range(cyclePhaseRule.premenstrualDaysBeforeNext));
  assert.deepEqual(evre.regular_cycle_days, { ...cyclePhaseRule.regularCycleDays });
  assert.equal(evre.min_cycles_for_backward_count, cyclePhaseRule.minCyclesForBackwardCount);
  assert.equal(evre.history_cycles, cyclePhaseRule.historyCycles);
  assert.equal(evre.expected_length, cyclePhaseRule.expectedLength);

  const not = rule('dongu.json', 'dongu-notu').value as Record<string, unknown>;
  assert.deepEqual(not.phases, [...cycleNoteRule.phases]);
  assert.deepEqual(not.signals, [...cycleNoteRule.signals]);
  assert.equal(not.changes_band, cycleNoteRule.changesBand);
  assert.equal(not.changes_status, cycleNoteRule.changesStatus);
  assert.equal(not.weaker_with_contraception, cycleNoteRule.weakerWithContraception);
  assert.equal(not.training_advice, cycleNoteRule.trainingAdvice);

  const duz = rule('dongu.json', 'dongu-duzensiz').value as Record<string, unknown>;
  assert.equal(duz.cycle_days_above, cycleIrregularRule.cycleDaysAbove);
  assert.equal(duz.history_cycles, cycleIrregularRule.historyCycles);
  assert.equal(duz.healthkit_deviation_lookback_days, cycleIrregularRule.healthkitDeviationLookbackDays);
  assert.deepEqual(duz.healthkit_deviations, [...cycleIrregularRule.healthkitDeviations]);
  assert.equal(duz.action, cycleIrregularRule.action);
  assert.equal(duz.comment, cycleIrregularRule.comment);

  for (const id of ['dongu-evre', 'dongu-notu', 'dongu-duzensiz']) {
    const r = rule('dongu.json', id) as Rule & { profile?: { source?: string[]; sex?: string[] } };
    assert.deepEqual(r.profile, { source: ['apple_health'], sex: ['kadin'] }, `${id} profili`);
  }
  const check = /phase = any \(array\[([^\]]+)\]\)/.exec(migrations);
  assert.ok(check, 'cycle_days evre CHECK kısıtı');
  assert.deepEqual(check[1]!.split(',').map((x) => x.trim().replace(/'/g, '')), [...cyclePhaseRule.phases]);
});

test('takviye birimleri ve sıklıkları veritabanı CHECK\'leriyle aynı (karar 0062)', async () => {
  const { supplementUnits, supplementFrequencies } = await import('../src/supplements.ts');
  const list = (re: RegExp) => {
    const m = migrations.match(re);
    assert.ok(m, re.source);
    return [...m[1]!.matchAll(/'([a-z_]+)'/g)].map((x) => x[1]);
  };
  assert.deepEqual(list(/dose_unit = any \(array\[([^\]]*)\]\)/), [...supplementUnits]);
  assert.deepEqual(list(/\(e\.c ->> 'unit'\) = any \(array\[([^\]]*)\]\)/), [...supplementUnits]);
  assert.deepEqual(list(/frequency = any \(array\[([^\]]*)\]\)/), [...supplementFrequencies]);
});
