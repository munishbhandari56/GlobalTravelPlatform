export type RegionGuide = {
  duration: string;
  routeNote: string;
  routes: { from: string; to: string; distance: string; time: string }[];
  dayPlans: { base: string; route: string[]; travel: string; explore: string; total: string; overnight: string; note?: string }[];
  stay: string;
  experiences: string[];
  safety: string[];
  source: { label: string; url: string };
};

// Published tourism distances are provided where available. Driving durations are
// intentionally not fabricated; visitors should check live conditions locally.
export const regionGuides: Record<string, RegionGuide> = {
  shimla: {
    duration: "Allow 3–4 days for Shimla and nearby hills. Chail and Narkanda each merit a separate day or overnight.",
    routeNote: "Official distances below are approximate. No dependable door-to-door driving times are published for these routes.",
    routes: [
      { from: "Shimla", to: "Jakhu Temple", distance: "2.5 km via Ridge walking route or 6 km via Circular Road", time: "Drive/walk duration not verified" },
      { from: "Shimla", to: "Mashobra", distance: "12 km", time: "Drive duration not verified" },
      { from: "Shimla", to: "Kufri Nature Park", distance: "16 km", time: "Drive duration not verified" },
      { from: "Shimla", to: "Naldehra", distance: "23 km", time: "Drive duration not verified" },
      { from: "Shimla", to: "Narkanda", distance: "65 km", time: "Drive duration not verified" },
    ],
    dayPlans: [{ base: "Shimla", route: ["The Ridge and Mall Road", "Jakhu Temple"], travel: "Walkable town route; Jakhu is about 2.5 km by footpath from the Ridge.", explore: "About 5–6 hours including meals and rest.", total: "One relaxed day", overnight: "Shimla", note: "Visit Kufri/Mashobra or Naldehra on a separate day. Do not combine Chail and Narkanda as quick stops." }],
    stay: "Use central Shimla for walkable heritage sights; consider a separate night around Narkanda or Chail to avoid rushed mountain-road returns.",
    experiences: ["Heritage walks", "Forest walks", "Village and orchard scenery", "Seasonal snow experiences where operating"],
    safety: ["Avoid night driving on hill roads; keep a weather buffer in monsoon and winter.", "Check current trail, road and activity access locally; use suitable footwear on forest paths."],
    source: { label: "Himachal Tourism — Shimla", url: "https://himachaltourism.gov.in/destination/shimla/" },
  },
  manali: {
    duration: "Allow 3–5 days for Manali and selected Kullu Valley outings. Upper Parvati and the Atal Tunnel–Sissu excursion need separate days.",
    routeNote: "The tourism department lists Solang 13 km and Naggar 22 km from Manali. Road time changes with traffic, weather and stops.",
    routes: [
      { from: "Manali", to: "Solang Valley", distance: "About 13 km", time: "Drive duration varies; verify locally" },
      { from: "Manali", to: "Naggar", distance: "About 22 km", time: "Drive duration varies; verify locally" },
      { from: "Manali", to: "Atal Tunnel and Sissu", distance: "Excursion route; distance varies by turnaround and stops", time: "Allow a full day; check tunnel/road status" },
    ],
    dayPlans: [
      { base: "Manali", route: ["Solang Valley", "Atal Tunnel", "Sissu", "Return to Manali"], travel: "Official tourism itinerary describes this as an excursion; exact drive time and total distance vary.", explore: "Allow short stops and a meal break; keep the day flexible.", total: "Full day, daylight return", overnight: "Manali", note: "Sissu is beyond the tunnel; verify weather, road status and any traffic restrictions before departure." },
      { base: "Manali", route: ["Naggar Castle area", "Naggar village"], travel: "Naggar is about 22 km from Manali; drive time not fixed.", explore: "About half a day at a relaxed pace.", total: "Half to full day", overnight: "Manali or Naggar", note: "Kasol/Manikaran and Tosh are in Parvati Valley and should be planned as another day, not added to this loop." },
    ],
    stay: "Stay in Manali for town services and day trips; use established local homestays in valley villages when extending the trip. Confirm access and facilities directly.",
    experiences: ["Village walks", "Heritage and monastery visits", "River and mountain viewpoints", "Adventure activities only with registered operators and suitable conditions"],
    safety: ["Check road status before the tunnel/Sissu drive and return in daylight.", "Rafting, paragliding and trekking depend on season, weather and authorized operators."],
    source: { label: "Himachal Tourism — Manali and excursion routes", url: "https://himachaltourism.gov.in/destination/manali/" },
  },
  kinnaur: {
    duration: "Allow 4–6 days. Split the journey between Kalpa/Reckong Peo and Sangla; Nako is a separate high-altitude stop on the onward route.",
    routeNote: "Approximate distances published by Himachal Tourism from Reckong Peo: Kalpa 13 km, Sangla 38 km, Chitkul 65 km and Nako 102 km. No reliable drive times are published.",
    routes: [
      { from: "Reckong Peo", to: "Kalpa", distance: "About 13 km", time: "Drive duration not verified" },
      { from: "Reckong Peo", to: "Sangla", distance: "About 38 km", time: "Drive duration not verified" },
      { from: "Reckong Peo", to: "Chitkul", distance: "About 65 km", time: "Drive duration not verified" },
      { from: "Reckong Peo", to: "Nako", distance: "About 102 km", time: "Plan as a separate transit day; drive duration not verified" },
    ],
    dayPlans: [
      { base: "Kalpa / Reckong Peo", route: ["Reckong Peo", "Kalpa", "Roghi (optional, access permitting)"], travel: "Kalpa is about 13 km from Reckong Peo; other local transfers vary.", explore: "About 3–5 hours, with breaks and acclimatization.", total: "One easy day", overnight: "Kalpa or Reckong Peo", note: "Keep the first day gentle and check local road access to Roghi." },
      { base: "Sangla", route: ["Sangla", "Rakchham", "Chitkul", "Return to Sangla"], travel: "Chitkul is approximately 25 km beyond Sangla in official tourism information; allow a flexible road day.", explore: "About 3–4 hours at villages/viewpoints, plus road stops.", total: "Full day", overnight: "Sangla", note: "Do not combine this with the Kalpa loop or onward drive to Nako." },
    ],
    stay: "Choose Kalpa/Reckong Peo and Sangla as separate bases; local homestays are available in these areas, but confirm amenities and road access ahead.",
    experiences: ["Village walks", "Orchard and valley scenery", "Buddhist and local heritage", "Photography from public viewpoints"],
    safety: ["Mountain roads can be narrow and affected by landslides; check current advisories and avoid night travel.", "Acclimatize gradually and keep a low-activity first day at altitude."],
    source: { label: "Himachal Tourism — Kinnaur", url: "https://himachaltourism.gov.in/destination/kinnaur/" },
  },
  spiti: {
    duration: "Plan at least 5–7 days for acclimatization and selected Spiti villages. Chandratal is a seasonal, separate overnight/multi-day excursion.",
    routeNote: "Official distances from Kaza are approximate. High altitude, limited medical support and seasonal road access make travel time especially variable.",
    routes: [
      { from: "Kaza", to: "Key Monastery", distance: "About 12 km", time: "Drive duration not verified" },
      { from: "Kaza", to: "Kibber", distance: "About 18 km", time: "Drive duration not verified" },
      { from: "Kaza", to: "Langza / Hikkim / Komic", distance: "About 16 / 17 / 18 km respectively", time: "Separate village-road legs; verify locally" },
      { from: "Kaza", to: "Dhankar", distance: "Route distance not stated here", time: "Allow a separate day; verify locally" },
      { from: "Kaza", to: "Chandratal", distance: "About 98 km", time: "Not a day-trip recommendation; seasonal road and overnight planning required" },
    ],
    dayPlans: [
      { base: "Kaza", route: ["Key Monastery", "Kibber", "Return to Kaza"], travel: "Official distances: Key about 12 km and Kibber about 18 km from Kaza; no verified drive duration.", explore: "About 3–4 hours, excluding flexible road/photo stops.", total: "Half to full day after acclimatization", overnight: "Kaza", note: "Use a gentle first day and skip higher villages if anyone feels unwell." },
      { base: "Kaza", route: ["Langza", "Hikkim", "Komic", "Return to Kaza"], travel: "Each village is roughly 16–18 km from Kaza; these are separate origin distances, not loop distance. Allow road and weather buffers.", explore: "About 3–4 hours across the villages.", total: "Full day", overnight: "Kaza", note: "Do not combine with Tabo, Pin Valley or Chandratal on the same day." },
      { base: "Tabo (separate base)", route: ["Tabo Monastery", "Local village visit"], travel: "Kaza–Tabo is about 48 km one way; drive duration not verified.", explore: "A relaxed monastery and village visit.", total: "Full transit/sightseeing day", overnight: "Tabo or Kaza after conditions check", note: "Chandratal (about 98 km from Kaza) needs a separate seasonal overnight/multi-day plan." },
    ],
    stay: "Use Kaza as the main service base and Tabo as a separate lower-valley overnight. Confirm heating, meals, fuel and medical access with local stays; availability is seasonal.",
    experiences: ["Monastery visits", "High-village walks", "Cold-desert landscape photography", "Guided nature walks after acclimatization"],
    safety: ["Altitude exceeds 3,000 m in much of the valley: acclimatize, hydrate and avoid strenuous activity at first.", "Check seasonal road opening, permits where applicable, weather and medical access; Chandratal access is seasonal."],
    source: { label: "Himachal Tourism — Spiti Valley", url: "https://himachaltourism.gov.in/destination/spiti-valley/" },
  },
  "dalhousie-chamba": {
    duration: "Allow 3–4 days for Dalhousie, Khajjiar and Chamba. Bharmour and Sach Pass need separate days or longer stays.",
    routeNote: "Official tourism distances vary slightly by page/route; the values below are approximate and drive times are not verified.",
    routes: [
      { from: "Dalhousie", to: "Khajjiar", distance: "About 22–23 km", time: "Drive duration not verified" },
      { from: "Dalhousie", to: "Chamba", distance: "About 54 km", time: "Drive duration not verified" },
      { from: "Chamba", to: "Bharmour", distance: "About 65 km", time: "Plan a separate road day; drive duration not verified" },
      { from: "Chamba", to: "Chamera Lake", distance: "About 40 km", time: "Drive duration not verified" },
    ],
    dayPlans: [
      { base: "Dalhousie", route: ["Dainkund approach", "Kalatop", "Khajjiar"], travel: "Khajjiar is about 22–23 km from Dalhousie; other legs and drive times vary.", explore: "About 4–5 hours, plus trail/viewpoint time.", total: "Full day", overnight: "Dalhousie", note: "Keep the order flexible; do not add Chamba town or Bharmour to this day." },
      { base: "Chamba", route: ["Laxmi Narayan Temple", "Bhuri Singh Museum", "Chaugan"], travel: "Central sights are a local town walk; exact walk length depends on stay location.", explore: "About 4–5 hours with meal/rest breaks.", total: "Half to full day", overnight: "Chamba", note: "Bharmour and Chamera Lake are separate outings." },
    ],
    stay: "Use Dalhousie for Khajjiar and nearby forest walks; stay in Chamba town for its temples and museum. Confirm local access before remote or seasonal routes.",
    experiences: ["Heritage walks", "Meadow and forest walks", "Temple and museum visits", "Lake viewpoints"],
    safety: ["Sach Pass is seasonal and can be closed by snow; confirm official road status before planning.", "Use daylight for mountain drives and check monsoon landslide advisories."],
    source: { label: "Himachal Tourism — Dalhousie and Chamba", url: "https://himachaltourism.gov.in/destination/dalhousie/" },
  },
  dharamshala: {
    duration: "Allow 3–5 days for Dharamshala, McLeodganj and nearby Kangra sights. Triund and Kareri Lake are trekking outings, not casual town stops.",
    routeNote: "Official tourism distances from Dharamshala include Bhagsunag Falls 11 km, Triund trail area 16 km, Kareri village 22 km and Baijnath 54 km. Trek time is separate from road travel.",
    routes: [
      { from: "Dharamshala", to: "Bhagsunag Falls", distance: "About 11 km", time: "Drive duration not verified; waterfall walk adds time" },
      { from: "McLeodganj area", to: "Triund", distance: "Trek route about 10 km", time: "Full-day trek; duration depends on pace and conditions" },
      { from: "Dharamshala", to: "Kareri village", distance: "About 22 km", time: "Drive duration not verified; lake requires a separate trek" },
      { from: "Dharamshala", to: "Baijnath", distance: "About 54 km", time: "Drive duration not verified" },
    ],
    dayPlans: [
      { base: "McLeodganj", route: ["McLeodganj town", "Bhagsunag Temple and waterfall", "Dharamkot"], travel: "Local road/walking legs; published distance to Bhagsunag area is about 11 km from Dharamshala; verify transfers locally.", explore: "About 4–5 hours, with lunch and walking breaks.", total: "One relaxed day", overnight: "McLeodganj or Dharamshala", note: "Triund is a separate full-day hike and should not be added." },
      { base: "McLeodganj (trek day)", route: ["McLeodganj trailhead", "Triund", "Return to trailhead"], travel: "About 10 km trekking route from the McLeodganj area; ascent/descent is strenuous and trail time is not the same as driving time.", explore: "Allow a full day and start early.", total: "Full day; overnight only with current permissions and suitable gear", overnight: "McLeodganj", note: "Kareri Lake is a longer trek, often overnight; plan separately." },
    ],
    stay: "Stay in McLeodganj/Dharamkot for walking access or lower Dharamshala for town transport. Palampur, Andretta and Bir are separate regional outings; confirm local stay facilities directly.",
    experiences: ["Tibetan cultural visits", "Temple and monastery visits", "Tea garden walks", "Paragliding only with authorized operators and suitable weather", "Guided trekking"],
    safety: ["Use proper shoes, water, layers and an early start for treks; check permissions and trail/weather conditions.", "Triund and Kareri are mountain hikes; turn back if weather worsens and avoid river edges during rain."],
    source: { label: "Himachal Tourism — Dharamshala", url: "https://himachaltourism.gov.in/destination/dharamshala/" },
  },
};
