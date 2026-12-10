import { type Bike, bikes } from "@/data/bikes";

/**
 * Ability axes for the radar chart.
 *
 * Two rules run the whole thing:
 *  - every axis is oriented so further out is better, which is why weight and seat
 *    height are inverted;
 *  - every axis scores against a fixed benchmark, never against the rest of the
 *    field. Scaling to the field makes the best bike on an axis score full marks
 *    however good it actually is, which flattered the Kove's range and handed the
 *    service axis to whoever printed the longest interval.
 */

/* ---------------------------------------------------------------------------
 * Real-world economy, miles per US gallon.
 *
 * Owner-reported figures (Fuelly) where a sample exists, otherwise a published
 * test or the manufacturer cycle figure. Tank size alone is not range: the
 * CRF300L carries half the Suzuki's fuel deficit and still goes further.
 * ------------------------------------------------------------------------- */
const MPG_US: Record<string, number> = {
  // Fuelly, 2021 model, 8 vehicles / 15,815 mi: 69.70
  "honda-crf300l-2021": 70,
  // Fuelly WR125 (2010), 2 vehicles: 70.96. Yamaha claims 94.
  "yamaha-wr125r-2026": 71,
  "aprilia-rx-125-2018": 80,
  "fantic-xef-250-trail-2024": 65,
  "aprilia-tuareg-660-2022": 52,
  // No data for the 2025 DR-Z4S yet; DR-Z400S predecessor runs ~49.7
  "suzuki-dr-z4s-2025": 50,
  // WMTC 6.2 L/100 km
  "kove-450-rally-2023": 38,
  // Fuelly combined: 48.57
  "honda-crf450l-2019": 49,
  // Reported ~38 mpg, ~80 mi from the 8.5 L tank
  "ktm-450-exc-f-2024": 38,
  "ktm-500-exc-f-2024": 36,
  // No published economy yet; scored as its class peer, the 450 EXC-F
  "ducati-desmo450-eds-2027": 38,
  // UK road tests: 52-53 imperial, so ~44 US
  "ccm-gp450-2014": 44,
  // no owner sample; carburetted road tune of the LC4, between the injected
  // 690s at 51 and the race-tuned Factory Replica at 40. The Adventure is scored
  // lower for the fairing it pushes and the softer tune it is quoted at.
  "ktm-640-adventure-2006": 42,
  "ktm-640-enduro-2006": 45,
  // Fuelly by year, 47.7 to 55. Same LC4 single as the 701.
  "ktm-690-enduro-r-2014": 51,
  "ktm-690-enduro-r-2019": 51,
  "ktm-690-enduro-r-2021": 51,
  "ktm-690-enduro-r-2026": 51,
  // no owner sample; a carburetted race tune of the same LC4, so under the road bike
  "ktm-690-rally-factory-replica-2007": 40,
  // Fuelly 2017, 5 vehicles / 17,145 mi: 47.57
  "husqvarna-701-enduro-2016": 48,
  "husqvarna-701-enduro-2017": 48,
  "husqvarna-701-enduro-2020": 48,
  "husqvarna-701-enduro-2026": 48,
  // KTM claims 83 imperial mpg on the WMTC cycle; knobblies and real roads cost you
  "ktm-390-enduro-r-2025": 60,
  "ktm-390-adventure-r-2025": 62,
  // Fuelly CRF300 Rally, same 286 single as the L with more bodywork to push
  "honda-crf300-rally-2021": 66,
  // Fuelly Tenere 700, 60+ vehicles: ~52. The variants share the CP2 twin.
  "yamaha-tenere-700-rally-2025": 52,
  "yamaha-tenere-700-world-raid-2022": 52,
  // Fuelly LC8c 790/890 adventure twins: high 40s
  "ktm-790-adventure-2023": 48,
  "husqvarna-norden-901-2022": 46,
  "husqvarna-norden-901-expedition-2023": 46,
  "ktm-890-adventure-r-2023": 46,
  "ktm-890-adventure-r-rally-2024": 46,
  // 293 single with a 21 L tank; makers claim 300+ miles, which lines up
  "rieju-aventura-rally-307-2025": 58,
  // no owner data; scored under the Ténéré 700's 52 for the extra twelve kilos
  "benda-capra-700-2027": 48,
  // twin: CFMoto quote roughly 200 miles from 17.5 L
  "cfmoto-450mt-2024": 44,
  // new 526 twin, no owner data yet; scored just under the 449 it sits above
  "cfmoto-550mt-x-2027": 42,
  // no owner data yet; scored with the 790 Adventure, whose engine the 800 is
  "cfmoto-800mt-x-2025": 48,
  "cfmoto-1000mt-x-2026": 45,
  // learner 125s run 70-80; this one is heavy and knobblied
  "ktm-125-enduro-r-2026": 70,
  // MCN's tested 43 imperial; an owner survey put it at 39
  "ktm-990-adventure-2006": 36,
  // same CFMoto 449 twin, no owner data of its own
  "fb-mondial-mud-452-2025": 44,
  // same LC4 single as the 690 and the 701
  "gasgas-es-700-2022": 51,
  // MCN's tested 51.2 imperial
  "royal-enfield-himalayan-450-2024": 43,
  // no owner data yet; Enfield's other air-oil twins return about 60 imperial
  "royal-enfield-himalayan-750-2027": 50,
  // MCN's tested 60 imperial
  "kawasaki-klx250-2009": 50,
  // Indian owner reports cluster at 33-38 kmpl; the Pro shares the engine
  "hero-xpulse-200-4v-2026": 80,
  "hero-xpulse-200-4v-pro-2026": 80,
  "voge-300-rally-2023": 65,
  // no owner data yet; scored as its class peer, the 450MT twin
  "moto-morini-alltrhike-450-2026": 48,
  // 600 single, no owner sample; scored between the 450s and the 690
  "ajp-pr7-2017": 55,
  // BMW quote 3.8 l/100 km on the WMTC cycle, which is 62; discounted the way
  // the 390 Adventure R's claim is, though this one runs road tyres
  "bmw-f450gs-2026": 55,
  // BMW quote 3.33 l/100 km, and a mild 313 single gets close to its claim
  "bmw-g310gs-2021": 68,
  // 1170 air-cooled boxer, and it drinks like one
  "bmw-hp2-enduro-2005": 45,
  "yamaha-tenere-700-2025": 55,
};

/* ---------------------------------------------------------------------------
 * Highway comfort inputs.
 *
 * Displacement comes off the bike itself. Wind protection is a judgement on a 0-5
 * scale, read off the bodywork: a rally tower with a screen shelters you, a number
 * plate does not. It is the one subjective number on the page.
 * ------------------------------------------------------------------------- */
/**
 * Wind protection, 0 to 5, judged off the bodywork. The one subjective number here.
 *
 * The scale is absolute and deliberately runs past this field:
 *
 *   0  nothing: a number board, a bare competition enduro
 *   1  a headlight cowl or small number-board fairing, no screen
 *   2  a slim rally tower or half fairing: something ahead of you, no wider than you
 *   3  fairing and screen wide enough to lift the blast off your chest, with your
 *      shoulders and helmet still out in it. The best on this list.
 *   4  bodywork wider than the rider and a tall adjustable screen, holding a real
 *      pocket of still air: an R1300GS. Nothing here.
 *   5  built around weather protection, a full touring fairing and lowers.
 *      Nothing here.
 *
 * Nothing on this list gets past 3. A tall rally tower is not protection if it is
 * narrow: the Kove is a slim bike behind a slim fairing and your shoulders are in
 * clean air, which is why it sits at 2 rather than the 5 it used to hold.
 */
const WIND: Record<string, number> = {
  // 0: nothing in front of you
  "ducati-desmo450-eds-2027": 0,
  "honda-crf450l-2019": 0,
  "ktm-450-exc-f-2024": 0,
  "ktm-500-exc-f-2024": 0,
  // 1: a cowl or a number board
  "bmw-hp2-enduro-2005": 1,
  "gasgas-es-700-2022": 1,
  // both XPulses carry a flyscreen, not a fairing: chest and shoulders in clean air
  "hero-xpulse-200-4v-2026": 1,
  "hero-xpulse-200-4v-pro-2026": 1,
  "honda-crf300l-2021": 1,
  "husqvarna-701-enduro-2016": 1,
  "husqvarna-701-enduro-2017": 1,
  "husqvarna-701-enduro-2020": 1,
  "husqvarna-701-enduro-2026": 1,
  "kawasaki-klx250-2009": 1,
  "ktm-125-enduro-r-2026": 1,
  "ktm-390-enduro-r-2025": 1,
  "ktm-640-enduro-2006": 1,
  "ktm-690-enduro-r-2014": 1,
  "ktm-690-enduro-r-2019": 1,
  "ktm-690-enduro-r-2021": 1,
  "ktm-690-enduro-r-2026": 1,
  "suzuki-dr-z4s-2025": 1,
  "yamaha-wr125r-2026": 1,
  "aprilia-rx-125-2018": 1,
  "fantic-xef-250-trail-2024": 0,
  "aprilia-tuareg-660-2022": 2,
  // 2: a rally tower or half fairing, narrow
  "ajp-pr7-2017": 2,
  "bmw-f450gs-2026": 2,
  "bmw-g310gs-2021": 2,
  "ccm-gp450-2014": 2,
  "honda-crf300-rally-2021": 2,
  "ktm-890-adventure-r-2023": 2,
  "ktm-890-adventure-r-rally-2024": 2,
  "kove-450-rally-2023": 2,
  "fb-mondial-mud-452-2025": 2,
  "ktm-640-adventure-2006": 2,
  "ktm-690-rally-factory-replica-2007": 2,
  "rieju-aventura-rally-307-2025": 2,
  "royal-enfield-himalayan-450-2024": 2,
  "royal-enfield-himalayan-750-2027": 2,
  "voge-300-rally-2023": 2,
  "yamaha-tenere-700-2025": 2,
  "yamaha-tenere-700-rally-2025": 2,
  // 3: wide enough to lift the blast off your chest
  "benda-capra-700-2027": 3,
  "cfmoto-450mt-2024": 3,
  "cfmoto-550mt-x-2027": 3,
  "cfmoto-800mt-x-2025": 3,
  "cfmoto-1000mt-x-2026": 3,
  "ktm-390-adventure-r-2025": 3,
  "husqvarna-norden-901-2022": 3,
  "husqvarna-norden-901-expedition-2023": 3,
  "ktm-790-adventure-2023": 3,
  "ktm-990-adventure-2006": 3,
  "moto-morini-alltrhike-450-2026": 3,
  "yamaha-tenere-700-world-raid-2022": 3,
};

/**
 * Top-gear comfort. Not min-max normalised: gearboxes here are only ever five or
 * six speeds, so scaling them to the field would make a single gear worth the
 * entire axis, more than a 112 cc displacement gap. A five-speed still has a top
 * gear, just a shorter one, worth maybe 10-15% more revs at speed.
 */
const GEAR_COMFORT: Record<number, number> = { 5: 0.75, 6: 1 };

// Derived, not hardcoded: a bike outside a fixed range would push a component
// past 1 and the index past 10, which is how a 1170 boxer once scored 10.2.
const CC_LO = Math.min(...bikes.map((b) => b.n.cc));
const CC_HI = Math.max(...bikes.map((b) => b.n.cc));
/**
 * The top of the scale, not the best bike here. Taking the observed maximum made
 * whichever bike I rated highest score full marks by definition, which is how a
 * narrow rally fairing came to define "full weather protection".
 */
const WIND_MAX = 5;

/**
 * Displacement on a log scale. The field spans 124 cc to 1170 cc, nearly ten to
 * one, so scaling it linearly crushes the small and mid-size bikes into the
 * bottom of the axis where most of them actually live. It also matches how the
 * motor feels: 125 to 400 is transformative, 700 to 1170 much less so.
 */
const engineScore = (cc: number) =>
  (Math.log(cc) - Math.log(CC_LO)) / (Math.log(CC_HI) - Math.log(CC_LO));

/**
 * Weights for the highway index. Engine sits above wind protection because at
 * equal weight a screen fully cancelled a 400 cc deficit, which let a 292 single
 * tie a 693. Named, and summed for the denominator, so the two cannot drift apart.
 */
const W_ENGINE = 4;
const W_WIND = 3;
const W_GEAR = 1;
const W_TOTAL = W_ENGINE + W_WIND + W_GEAR;

/**
 * How well the bike settles at road speed, 0 to 1. A tall sixth gear is little
 * help if the motor is a 125 and there is nothing to hide behind, but weather
 * protection cannot make up for an engine that is simply too small.
 */
export function highwayComfort(b: Bike): number {
  const gear = GEAR_COMFORT[Number(b.spec.gears)] ?? 1;
  // WIND has no entry for a bike until someone judges it; falling through to
  // undefined turned the whole index into NaN, so a new bike scores mid-scale
  // and is obvious on the chart rather than silently poisoning it.
  const wind = (WIND[b.slug] ?? WIND_MAX / 2) / WIND_MAX;
  return (W_GEAR * gear + W_ENGINE * engineScore(b.n.cc) + W_WIND * wind) / W_TOTAL;
}

const L_PER_US_GAL = 3.785;

/** Usable range on one tank, in miles. */
export function rangeMiles(b: Bike): number {
  return Math.round((b.n.tankL / L_PER_US_GAL) * (MPG_US[b.slug] ?? 45));
}

export const mpgFor = (b: Bike) => MPG_US[b.slug] ?? 45;

/**
 * Full marks on the range axis. Nothing here reaches it, which is the point:
 * this is a class of short-legged bikes and the chart should say so.
 */
export const RANGE_FULL_MARKS = 500;

/** Bikes with no published figure are left out: a null must not drag the floor to zero. */
const span = (pick: (b: Bike) => number | null) => {
  const vs = bikes.map(pick).filter((v): v is number => v !== null);
  return { lo: Math.min(...vs), hi: Math.max(...vs) };
};
const unit = (v: number, r: { lo: number; hi: number }) =>
  r.hi === r.lo ? 1 : (v - r.lo) / (r.hi - r.lo);

/**
 * Full-rate credit up to the knee, then a much shallower slope to the ceiling.
 *
 * Used wherever more of something stops mattering past a point. It never docks
 * the leader, which still reaches 1: it stops the gap between "enough" and "more
 * than enough" being worth as much as the gap between "little" and "enough".
 */
const kneeScore = (v: number, knee: number, ceiling: number, atKnee: number) => {
  if (v <= knee) return atKnee * (v / knee);
  if (ceiling <= knee) return 1;
  return atKnee + (1 - atKnee) * ((v - knee) / (ceiling - knee));
};

/**
 * Performance is power and torque per kilogram, not power and torque.
 *
 * Output on its own says how fast a bike is in a straight line, which is not
 * what makes a dual sport good. What a rider feels is how much of it there is to
 * move: 63 hp in the 126 kg Ducati is a livelier machine than 72 hp in a 208 kg
 * Tenere, and scoring raw output said the opposite.
 *
 * Weight is kerb, not dry, because that is the bike you actually push.
 *
 * Both benchmarks are fixed and neither is reached here, so a heavier bike can
 * never buy the axis back with more engine, and the best bike on it is not
 * handed full marks just for leading the field.
 *
 * Stopping is the third term. Textbook braking is mass-independent, because
 * deceleration is the friction coefficient times gravity and the mass cancels.
 * That assumes the coefficient is constant, and it is not: grip falls as the
 * tyre is loaded harder. On a 21-inch knobbly the contact patch is small to
 * begin with, so the load per unit area climbs quickly with the weight of the
 * bike, and a heavy one runs out of grip sooner. Over this field's range, 114 kg
 * to 220 kg, that is not a rounding error.
 *
 * It carries half the weight of the other two. At equal weight a light 125
 * reaches the middle of the axis on the strength of stopping well, which reads
 * as performance it does not have; and weight is already this axis's strongest
 * input through the two ratios above, before it appears again in offroad ease.
 */
const PW_FULL_MARKS = 0.6; // hp per kg
const TW_FULL_MARKS = 0.6; // Nm per kg
const BRAKE_FULL_MARKS = 110; // kg at which the grip-limited term scores full marks
const W_BRAKE = 0.5;
const W_PERF = 1 + 1 + W_BRAKE;

export function performance(b: Bike): number {
  return (
    (b.n.hp / b.n.wetKg / PW_FULL_MARKS +
      b.n.nm / b.n.wetKg / TW_FULL_MARKS +
      W_BRAKE * Math.min(1, BRAKE_FULL_MARKS / b.n.wetKg)) /
    W_PERF
  );
}

/**
 * How low the bike carries its mass, 1 to 4. Not shown anywhere: it exists only
 * to feed the offroad index, because a bike that keeps its weight low is far
 * easier to handle off the tarmac than its kerb weight alone suggests.
 *
 * 1 is the norm. The LC4 690/701 sit at 2 for their underseat tank. The two
 * boxers are 3: cylinders lying flat at axle height put their mass low, though
 * both are still heavy bikes.
 */
const LOW_COG: Record<string, number> = {
  "bmw-hp2-enduro-2005": 3,
  "bmw-r12g-s-2025": 3,
  "husqvarna-701-enduro-2016": 2,
  "husqvarna-701-enduro-2017": 2,
  "husqvarna-701-enduro-2020": 2,
  "husqvarna-701-enduro-2026": 2,
  "ktm-690-enduro-r-2014": 2,
  "ktm-690-enduro-r-2019": 2,
  "ktm-690-enduro-r-2021": 2,
  "ktm-690-enduro-r-2026": 2,
};
const COG_BASE = 1;
/**
 * A fixed ceiling, not the observed maximum. Dividing by the maximum would make
 * the best bike here score 1.0 whatever its value, so lowering the HP2 from 4 to
 * 3 would have moved it not at all and merely lifted everything else. 4 is a
 * theoretical best that nothing on this list reaches.
 */
const COG_MAX = 4;
/** Scored absolutely, so the 1 that most bikes sit at is a baseline, not a zero. */
const cogScore = (slug: string) => Math.min(1, (LOW_COG[slug] ?? COG_BASE) / COG_MAX);

/**
 * Weight is a penalty, not a credit.
 *
 * Every bike starts from OFFROAD_BASE and weight takes away from it, because
 * nobody wants mass off road: there is no amount of it that helps. 100 kg dry is
 * where it starts costing, and every kilogram past that is a kilogram to pick up,
 * turn, and stop. Nothing on this list is under 100 kg, so every bike here is
 * paying something.
 *
 * The other three factors work the other way, earning back what weight takes.
 * That is why the base sits mid-scale: a bike with good clearance, a low centre
 * of gravity and a reachable seat can climb back above it, and a heavy one cannot.
 *
 * Dry weight, not kerb: it is the published figure that does not move with tank
 * size, so a 23-litre bike is not marked down twice for carrying its own range.
 * The braking term still uses kerb, because braking loads the fuel too.
 *
 * A kilogram is worth 1/LIGHT_SPAN, floored so one term cannot run away with the
 * axis.
 */
// 0.6, not 0.5: at 0.5 the heaviest bikes bottomed out at zero and stopped being
// told apart, and a Tenere 700 reading 0.3 said it cannot be taken off road at
// all rather than that it is hard work. The base is an offset, so this lifts the
// whole axis without changing any bike's position relative to another.
const OFFROAD_BASE = 0.6;
const LIGHT_ZERO = 100; // kg dry: past here weight counts against the bike
// kg over the threshold for a full point of penalty. 85 rather than a round 100:
// the span sets how hard weight bites, and at 100 it quietly cancelled the rise
// in W_LIGHT, making a kilogram cost less than it did before the change.
const LIGHT_SPAN = 85;
const LIGHT_MIN = -1.5;
const SEAT = span((b) => b.n.seatMm);
const CLEAR = span((b) => b.n.clearanceMm);

/**
 * Weights for the offroad index. Mass leads, clearance follows, the rest temper.
 *
 * Lightness outweighs clearance because the axis measures ease, not capability.
 * You can pick a line around an obstacle a low bike would ground on; you cannot
 * pick a 220 kg bike out of a rut. Weight is also what agility is made of: roll
 * inertia scales with it, so a light bike changes direction for less effort
 * everywhere, not only where the ground is rough.
 */
const W_LIGHT = 2;
const W_CLEAR = 1;
const W_COG = 0.5;
const W_SEAT = 0.3;
const W_OFFROAD = W_LIGHT + W_CLEAR + W_COG + W_SEAT;

/**
 * How readily the bike goes off the tarmac. Ease, not capability: a light bike
 * that carries its weight low and lets you reach the ground is easy to point at
 * a trail, which is a different question from how fast it gets down one.
 *
 * Rolling all three into one axis is what stops the chart double-counting. Wet
 * weight and clearance correlate at r = -0.75, so as separate spokes they would
 * swell the same lobe of the polygon for what is largely one trait. Seat height
 * is scored low-is-better, which is about reaching the ground rather than
 * capability, and is why it only gets 0.3: clearance already carries the
 * suspension-travel part of a tall seat.
 */
export function offroad(b: Bike): number {
  const light = Math.min(1, Math.max(LIGHT_MIN, (LIGHT_ZERO - b.n.dryKg) / LIGHT_SPAN));
  // unpublished clearance scores as the worst on the list, not as zero millimetres
  const clear = unit(b.n.clearanceMm ?? CLEAR.lo, CLEAR);
  const low = 1 - unit(b.n.seatMm, SEAT);
  const cog = cogScore(b.slug);
  const raw =
    OFFROAD_BASE + (W_LIGHT * light + W_CLEAR * clear + W_COG * cog + W_SEAT * low) / W_OFFROAD;
  // the weight penalty is allowed to go negative, but the axis itself is not: a
  // bike being hard work is the bottom of the scale, and the figure is printed
  // straight onto the chart.
  return Math.min(1, Math.max(0, raw));
}

export type Axis = {
  key: string;
  label: string;
  /** raw value, already oriented so higher is better */
  value: (b: Bike) => number;
  display: (b: Bike) => string;
  /** absolute axes ignore the field and score against a fixed benchmark */
  absolute?: (b: Bike) => number;
};

/**
 * Hours-based intervals do not convert to mileage, so the chart assumes a 30 mph
 * working average purely to place them on the same axis. The table keeps hours.
 * The hours are read off the spec string, so a new hours-based bike needs no
 * change here.
 */
const MPH = 30;
const serviceMiles = (b: Bike) => {
  if (b.n.serviceMi !== null) return b.n.serviceMi;
  const hours = Number(b.spec.serviceInterval.match(/^(\d+)\s*hr$/)?.[1]);
  return Number.isFinite(hours) ? hours * MPH : 0;
};

/**
 * Service is scored on a soft knee rather than against the field.
 *
 * Min-max scaling handed full marks to whoever published the longest interval,
 * which is a number a manufacturer can raise without changing the motorcycle.
 * It was worth over a point of the overall score to the 790 and 890.
 *
 * KTM's own schedule reads "15,000 km or annually, whichever comes first", so
 * once the interval covers a year's riding it stops changing how often the bike
 * is actually booked in. Past the knee it still counts, at roughly a third of
 * the rate: 6,000 miles scores 8.5, and the 9,320-mile bikes still reach 10.
 */
const SERVICE_KNEE = 6000; // about 10,000 km, a year for most riders
const SERVICE_AT_KNEE = 0.85;
const SERVICE_HI = Math.max(...bikes.map(serviceMiles));

/**
 * The axis sits in a band rather than running to zero.
 *
 * Service was creating 75% of the spread in the overall standing, three times
 * the next axis, because it was the only one using its full range: intervals run
 * 20 to 1 across this field while every other axis lives inside five points.
 * That let one figure decide the order.
 *
 * The floor also says something true. A 600-mile interval is expensive, not
 * worthless, and scoring it 0.8 read as though the bike could not be serviced at
 * all. Ordering is untouched; the axis simply stops being the whole argument.
 */
const SERVICE_FLOOR = 0.3;
const serviceScore = (mi: number) =>
  SERVICE_FLOOR + (1 - SERVICE_FLOOR) * kneeScore(mi, SERVICE_KNEE, SERVICE_HI, SERVICE_AT_KNEE);

export const AXES: Axis[] = [
  {
    key: "service",
    label: "Service",
    value: serviceMiles,
    display: (b) => b.spec.serviceInterval,
    absolute: (b) => serviceScore(serviceMiles(b)),
  },
  {
    key: "range",
    label: "Range",
    value: rangeMiles,
    display: (b) => `${rangeMiles(b)} mi`,
    absolute: (b) => rangeMiles(b) / RANGE_FULL_MARKS,
  },
  {
    key: "performance",
    label: "Performance",
    value: performance,
    display: (b) => `${(performance(b) * 10).toFixed(1)}/10`,
    absolute: performance,
  },
  {
    key: "offroad",
    label: "Offroad ease",
    value: offroad,
    display: (b) => `${(offroad(b) * 10).toFixed(1)}/10`,
    absolute: offroad,
  },
  {
    key: "highway",
    label: "Highway",
    value: highwayComfort,
    display: (b) => `${(highwayComfort(b) * 10).toFixed(1)}/10`,
    absolute: highwayComfort,
  },
];

const RANGES = Object.fromEntries(
  AXES.map((a) => {
    const vs = bikes.map(a.value);
    return [a.key, { lo: Math.min(...vs), hi: Math.max(...vs) }];
  }),
);

/** 0.06 floor so a worst-in-class axis still renders as a visible spoke. */
export function score(bike: Bike, axis: Axis) {
  if (axis.absolute) return Math.min(1, Math.max(0.06, axis.absolute(bike)));
  const { lo, hi } = RANGES[axis.key];
  if (hi === lo) return 1;
  return 0.06 + 0.94 * ((axis.value(bike) - lo) / (hi - lo));
}

/**
 * Overall standing: the area of the polygon the chart actually draws, as a
 * fraction of a full one, square-rooted so a bike scoring x on every axis reads
 * exactly x rather than x squared.
 *
 * Radar area depends on the order of the axes, because the same five scores
 * arranged differently enclose a different shape. Across all twelve distinct
 * orders the leader does not change, but its figure moves by about half a point,
 * so treat this as a summary of the chart as drawn rather than a law. It also
 * rewards all-rounders over specialists by construction: the best bike here off
 * road is nowhere near the top of it.
 */
export function overall(b: Bike): number {
  return polygonScore(AXES.map((a) => score(b, a)));
}

/** Area of the polygon those spokes enclose, rooted so a flat x reads as x. */
function polygonScore(r: number[]): number {
  const paired = r.reduce((sum, v, i) => sum + v * r[(i + 1) % r.length], 0);
  return Math.sqrt(paired / r.length);
}

/**
 * How good the bike is to ride, ignoring what it costs to own.
 *
 * Performance, offroad ease and highway comfort only: the three axes about being
 * on the bike. Service interval and range are real considerations, but they are
 * about running it, and they dominate the overall standing enough that a big
 * adventure twin can win it while being beaten on every riding axis by a single
 * half its price.
 *
 * Same area shape as the overall standing, over a triangle instead of a
 * pentagon, so the two numbers are read the same way.
 */
const RIDING_AXES = ["performance", "offroad", "highway"];

export function riding(b: Bike): number {
  return polygonScore(AXES.filter((a) => RIDING_AXES.includes(a.key)).map((a) => score(b, a)));
}
