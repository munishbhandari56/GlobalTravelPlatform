import rawPhotoCredits from "./destination-photo-credits.json";

export type DestinationPhoto = {
  destination: string;
  imageUrl: string | null;
  sourcePage?: string;
  commonsTitle?: string;
  photographer?: string;
  license?: string;
  credit?: string;
  fileUrl?: string;
  missingReason?: string;
};

export type DestinationAttraction = {
  name: string;
  description: string;
  photoKey: string;
  distance: string;
  explorationTime?: string;
  note?: string;
};

export type TourStop = {
  name: string;
  transfer: string;
  timeOnSite: string;
  description?: string;
};

export type DayRoute = {
  title: string;
  base: string;
  start: string;
  distance: string;
  travelTime: string;
  duration: string;
  note: string;
  stops: TourStop[];
};

export type Destination = {
  slug: string;
  name: string;
  intro: string;
  bestTime: string;
  heroPhotoKey: string;
  heroImageUrl?: string;
  attractions: DestinationAttraction[];
  dayRoutes: DayRoute[];
  multiDayNote: string;
  sources: { label: string; url: string }[];
};

export const photoCredits = rawPhotoCredits as Record<string, DestinationPhoto>;

const destinationRecords: Destination[] = [
  {
    slug: "kasol",
    name: "Kasol",
    intro: "A relaxed Parvati Valley base for riverside walks, local cafés and short village hikes. Build in time for the narrow valley road and keep upper-village walks flexible.",
    bestTime: "March to June and September to November are comfortable for valley walks. Monsoon rain can affect roads and trails; winter brings colder, quieter conditions.",
    heroPhotoKey: "kasol/kasol.jpg",
    attractions: [
      { name: "Manikaran Sahib", description: "A revered Sikh pilgrimage site beside the Parvati River, known for its gurdwara and hot springs.", photoKey: "kasol/manikaran-sahib.jpg", distance: "About 4–5 km from Kasol; roughly 15–20 min by road." },
      { name: "Chalal", description: "A small riverside village reached on foot from Kasol by a forested path and footbridge.", photoKey: "kasol/chalal.jpg", distance: "A short walk from Kasol; allow about 20–30 min each way." },
      { name: "Katagla", description: "A quiet hamlet and riverside camping area in the lower Parvati Valley.", photoKey: "kasol/katagla.jpg", distance: "A local valley walk from Kasol; confirm trail access locally." },
      { name: "Tosh", description: "A high village above Barshaini with wooden houses, mountain views and cafés.", photoKey: "kasol/tosh.jpg", distance: "Around 20 km by road from Kasol to the Barshaini–Tosh area; local road and final access vary." },
      { name: "Pulga", description: "A forested village above Barshaini, reached by a steep uphill walk through the valley.", photoKey: "kasol/pulga.jpg", distance: "Upper Parvati Valley; allow a separate day from Kasol." },
      { name: "Kalga", description: "A small hillside village with homestays, orchards and quiet walking trails.", photoKey: "kasol/kalga.jpg", distance: "Above Barshaini; allow a separate day and check the current trail." },
      { name: "Barshaini", description: "The road-end settlement and common starting point for treks to the upper Parvati villages.", photoKey: "kasol/barshaini.jpg", distance: "About 16 km from Kasol by the valley road; road time varies." },
      { name: "Grahan", description: "A traditional mountain village reached by a sustained forest hike from the Kasol area.", photoKey: "kasol/grahan.jpg", distance: "A several-hour hike from Kasol; not a quick road-side stop." },
    ],
    dayRoutes: [{
      title: "Kasol riverside and Manikaran",
      base: "Kasol town",
      start: "8:30 AM from central Kasol",
      distance: "About 8–10 km return by road to Manikaran, plus the Chalal walking path.",
      travelTime: "Manikaran is about 4–5 km / 15–20 min each way. Chalal is about 20–30 min on foot each way; allow extra time for the footbridge and trail conditions.",
      duration: "About 6–7 hours including visits and lunch",
      note: "This is a comfortable lower-valley day. Do not add Tosh, Pulga, Kalga or Grahan to the same itinerary; those need a separate day and some require substantial walking.",
      stops: [
        { name: "Manikaran Sahib", transfer: "Kasol → Manikaran: 4–5 km, about 15–20 min by road", timeOnSite: "1.5–2 hours", description: "Visit the gurdwara complex and riverside area respectfully." },
        { name: "Kasol riverside lunch", transfer: "Return to Kasol: 4–5 km, about 15–20 min", timeOnSite: "1 hour", description: "Pause for lunch and keep a buffer for traffic on the narrow valley road." },
        { name: "Chalal walk", transfer: "Walk from Kasol across the footbridge; about 20–30 min each way", timeOnSite: "2–2.5 hours", description: "Walk to the village and return before dusk; wear shoes with grip." },
        { name: "Kasol market and river", transfer: "Walk within central Kasol", timeOnSite: "45–60 minutes", description: "Finish with an easy stroll close to your stay." },
      ],
    }],
    multiDayNote: "Tosh, Pulga and Kalga are upper-valley outings; Grahan is a proper hike. Keep these for another day or an overnight stay rather than stacking them onto the Manikaran–Chalal loop.",
    sources: [
      { label: "Himachal Tourism: Kullu, Kasol and Manikaran", url: "https://himachaltourism.gov.in/destination/kullu-2/" },
      { label: "Kasol to Manikaran distance and local travel options", url: "https://traveltriangle.com/himachal-tourism/kasol/places-to-visit/manikaran-sahib/how-to-reach" },
      { label: "Kasol and Parvati Valley trail notes", url: "https://kasol.com/getting-to-kasol/" },
    ],
  },
  {
    slug: "kasauli",
    name: "Kasauli",
    intro: "A compact colonial hill town for slow walks, church architecture, forest paths and sunset viewpoints. The town centre is walkable; outlying sites have separate access and opening restrictions.",
    bestTime: "March to June and September to November bring milder days and clearer walking weather. Monsoon trails can be slippery; winter is cool and sometimes misty.",
    heroPhotoKey: "kasauli/kasauli.jpg",
    attractions: [
      { name: "Mall Road", description: "Kasauli’s central pedestrian-friendly lanes, lined with old buildings, cafés and small shops.", photoKey: "kasauli/kasauli-mall-road.jpg", distance: "In the town centre; walk between the Upper and Lower Mall sections." },
      { name: "Christ Church", description: "A landmark 19th-century church with a distinctive colonial-era exterior and peaceful setting.", photoKey: "kasauli/christ-church-kasauli.jpg", distance: "On the Mall Road, within the central walking area." },
      { name: "Gilbert Trail", description: "A narrow woodland path with birdlife and valley views; surfaces can be uneven.", photoKey: "kasauli/gilbert-trail-kasauli.jpg", distance: "A short local walk from the town centre; trail length depends on the open section." },
      { name: "Sunset Point", description: "A popular evening viewpoint over the lower hills and plains.", photoKey: "kasauli/sunset-point-kasauli.jpg", distance: "Within a short walk of the central town area." },
      { name: "Monkey Point", description: "The town’s highest viewpoint, with a Hanuman temple and broad views on clear days.", photoKey: "kasauli/monkey-point-kasauli.jpg", distance: "Outside the central walk; check current entry rules and access with local authorities." },
      { name: "Lover’s Lane", description: "A quiet, tree-lined lane suited to a slow walk and hillside views.", photoKey: "kasauli/lovers-lane-kasauli.jpg", distance: "A local walking route; exact length varies with the chosen entry point." },
      { name: "Gurkha Fort", description: "A historic hilltop fort near Subathu, reached by a separate road and uphill approach.", photoKey: "kasauli/gurkha-fort-subathu.jpg", distance: "A separate outing from Kasauli; confirm access and road conditions before going." },
      { name: "Dharampur", description: "A neighbouring hill settlement and transport junction below Kasauli.", photoKey: "kasauli/dharampur-himachal-pradesh.jpg", distance: "Around 12 km from Kasauli by road; travel time varies with traffic." },
    ],
    dayRoutes: [{
      title: "Kasauli heritage and forest walk",
      base: "Kasauli town centre",
      start: "9:00 AM near Christ Church",
      distance: "A compact town walking circuit; exact distance depends on open trail sections.",
      travelTime: "Primarily on foot. Allow 10–25 minutes between central stops and extra time for the Gilbert Trail; these are planning estimates, not live route timings.",
      duration: "About 5–6 hours at an easy pace",
      note: "This itinerary covers central Kasauli. Monkey Point has controlled access and should be treated as an optional separate visit; check the day’s rules and opening hours.",
      stops: [
        { name: "Christ Church and Mall Road", transfer: "Start in the town centre; walk between the sights", timeOnSite: "1–1.5 hours", description: "See the church exterior and explore the central lanes." },
        { name: "Lover’s Lane", transfer: "Continue on foot through the local lanes", timeOnSite: "45–60 minutes", description: "Take a relaxed walk; choose a turnaround point based on trail conditions." },
        { name: "Gilbert Trail", transfer: "Walk to the signed trail access", timeOnSite: "1.5–2 hours", description: "Walk only as far as conditions and daylight allow." },
        { name: "Sunset Point", transfer: "Return toward town on foot", timeOnSite: "45–60 minutes", description: "Finish with a viewpoint stop; sunset timing changes by season." },
      ],
    }],
    multiDayNote: "The town-centre walk fits in one day. Gurkha Fort near Subathu and Dharampur are separate out-of-town outings; avoid combining them with a full trail day unless you have extra time.",
    sources: [
      { label: "Incredible India: Kasauli sights and Mall Road", url: "https://www.prod.incredibleindia.gov.in/content/incredible-india-v2/ko/destinations/kasauli/things-to-do.html" },
      { label: "Himachal Tourism: Solan and the Kasauli road", url: "https://himachaltourism.gov.in/destination/solan/" },
    ],
  },
  {
    slug: "kullu",
    name: "Kullu",
    intro: "A riverside town and cultural base in the Beas Valley, with temples, palace heritage and easy access to villages on the left bank. Naggar and Jana make a fuller day trip from town.",
    bestTime: "March to June for comfortable sightseeing, or September to November for autumn colours and the Kullu Dussehra season. Heavy monsoon rain can disrupt road plans.",
    heroPhotoKey: "kullu/kullu.jpg",
    attractions: [
      { name: "Naggar Castle", description: "A stone-and-timber heritage building overlooking the Beas Valley, now part of a heritage stay.", photoKey: "kullu/naggar-castle.jpg", distance: "About 23 km from Kullu town; roughly 35–40 min by road in normal conditions." },
      { name: "Jana Waterfall", description: "A forest-side waterfall reached by a winding local road and a short walk from the village.", photoKey: "kullu/jana-waterfall-kullu.jpg", distance: "About 29–30 km from Kullu town; allow roughly 45–50 min each way." },
      { name: "Raison", description: "A quiet Beas-side area known for orchards, riverside camping and rafting access.", photoKey: "kullu/raison-kullu.jpg", distance: "North of Kullu on the Manali road; use a local map for the exact stop." },
      { name: "Kais", description: "A small village in the Kullu Valley with a local, rural feel away from the busier town centre.", photoKey: "kullu/kais-kullu.jpg", distance: "A short local drive from Kullu; precise road distance depends on the village entry." },
      { name: "Bijli Mahadev", description: "A hilltop Shiva temple reached by road followed by a sustained uphill walk.", photoKey: "kullu/bijli-mahadev-kullu.jpg", distance: "A separate half-day outing from Kullu; include the uphill walk in your timing." },
      { name: "Vaishno Devi Temple", description: "A temple set beside the Beas highway north of Kullu town.", photoKey: "kullu/vaishno-devi-temple-kullu-himachal-pradesh.jpg", distance: "On the Kullu–Manali road; confirm the exact route from your stay." },
      { name: "Raghunath Temple", description: "A central temple housing the valley’s revered deity, closely tied to Kullu’s Dussehra celebrations.", photoKey: "kullu/raghunath-temple-kullu.jpg", distance: "In central Kullu, within the palace and Dhalpur area." },
      { name: "Sultanpur Palace", description: "The historic palace complex associated with Kullu’s former royal seat and local heritage.", photoKey: "kullu/sultanpur-palace-kullu.jpg", distance: "In central Kullu, near the Raghunath Temple area." },
    ],
    dayRoutes: [{
      title: "Naggar Castle and Jana Falls",
      base: "Kullu town",
      start: "8:00 AM from central Kullu",
      distance: "About 65 km total road travel for the Kullu–Naggar–Jana–Kullu loop.",
      travelTime: "Kullu to Naggar is about 23 km / 35–40 min; Naggar to Jana is about 12 km. Return drive time varies on the narrow valley roads.",
      duration: "About 7–8 hours including stops and lunch",
      note: "This is a full but realistic day with an early start. Keep town temples for a separate short outing; do not add Bijli Mahadev’s uphill walk to this loop.",
      stops: [
        { name: "Naggar Castle", transfer: "Kullu → Naggar: about 23 km / 35–40 min", timeOnSite: "1.5 hours", description: "Explore the castle and valley viewpoints." },
        { name: "Jana village and waterfall", transfer: "Naggar → Jana: about 12 km / 25–35 min; short walk to the fall", timeOnSite: "1.5–2 hours", description: "Allow time for the walk and a relaxed lunch at a local dhaba." },
        { name: "Return to Kullu", transfer: "Jana → Kullu: about 30 km / 45–55 min", timeOnSite: "Travel buffer", description: "Roadworks, traffic and weather can extend the return." },
      ],
    }],
    multiDayNote: "Bijli Mahadev needs a separate half-day because of the uphill walk. Raison, Kais and the central temples are best paired with a slower town day rather than the Naggar–Jana loop.",
    sources: [
      { label: "Himachal Tourism: Kullu attractions and seasons", url: "https://himachaltourism.gov.in/destination/kullu-2/" },
      { label: "Naggar and Jana route distances", url: "https://himlocal.com/itineraries/kullu-naggar-and-jana-two-days" },
      { label: "Himachal Tourism: Bijli Mahadev temple walk", url: "https://himachaltourism.gov.in/destination/temples/" },
    ],
  },
  {
    slug: "spiti-valley",
    name: "Spiti Valley",
    intro: "A high-altitude cold desert of monasteries, remote villages and stark mountain scenery. Kaza is a practical base, but its outer hamlets sit on exposed roads where weather and acclimatisation should shape each day.",
    bestTime: "May to October is the usual road-trip season. Access from the Manali side is seasonal, and weather can change quickly; carry warm layers even in summer.",
    heroPhotoKey: "spiti-valley/spiti-valley.jpg",
    attractions: [
      { name: "Key Monastery", description: "Spiti’s best-known hilltop monastery, with prayer halls, murals and views over the valley.", photoKey: "spiti-valley/key-monastery-spiti.jpg", distance: "About 12 km from Kaza." },
      { name: "Kibber", description: "A high village above Key, known for its stone houses and access to high-altitude wildlife country.", photoKey: "spiti-valley/kibber-spiti.jpg", distance: "About 18 km from Kaza; around 6 km beyond Key village." },
      { name: "Chicham Bridge", description: "A dramatic suspension bridge crossing a deep gorge near Kibber.", photoKey: "spiti-valley/chicham-bridge-spiti.jpg", distance: "Near Kibber; road distance depends on the Kaza approach." },
      { name: "Langza", description: "A high village with a large Buddha statue, fossil-rich slopes and views of the surrounding peaks.", photoKey: "spiti-valley/langza-spiti.jpg", distance: "About 16 km from Kaza." },
      { name: "Hikkim", description: "A remote high-altitude village often visited for its post office and wide valley views.", photoKey: "spiti-valley/hikkim-spiti.jpg", distance: "About 17 km from Kaza." },
      { name: "Komic", description: "A high village with Tangyud Monastery and a striking setting above the Spiti plateau.", photoKey: "spiti-valley/komic-spiti.jpg", distance: "About 18 km from Kaza by the local road." },
      { name: "Dhankar", description: "A cliffside monastery and former fort above the Spiti River, with a separate uphill lake walk.", photoKey: "spiti-valley/dhankar-monastery-spiti.jpg", distance: "On the Kaza–Tabo side road; allow a separate outing from Kaza." },
    ],
    dayRoutes: [
      {
        title: "Kaza east circuit: Key, Kibber and Chicham",
        base: "Kaza",
        start: "8:00 AM after acclimatising in Kaza",
        distance: "Roughly 45–55 km for the return loop, depending on the chosen village roads.",
        travelTime: "Official tourism distances list Key at 12 km, Kibber at 18 km and Kibber 6 km beyond Key. No reliable live driving time is published; allow 2–3 hours on the road with stops.",
        duration: "About 7–8 hours with a slow pace and meal break",
        note: "Do not combine this with the Langza–Hikkim–Komic loop. Keep the schedule flexible for altitude, road surface and weather.",
        stops: [
          { name: "Key Monastery", transfer: "Kaza → Key: about 12 km", timeOnSite: "1.5 hours", description: "Take time to walk the monastery complex respectfully." },
          { name: "Kibber village", transfer: "Key → Kibber: about 6 km", timeOnSite: "1 hour", description: "Walk through the village and take a break before continuing." },
          { name: "Chicham Bridge", transfer: "Continue from Kibber on the local road; confirm current access", timeOnSite: "45–60 minutes", description: "Stop only at safe pull-outs and return to Kaza with daylight." },
          { name: "Return to Kaza", transfer: "Retrace the route to Kaza", timeOnSite: "Road buffer", description: "Use Kaza as the end point; avoid adding distant villages." },
        ],
      },
      {
        title: "Kaza high-village circuit: Langza, Hikkim and Komic",
        base: "Kaza",
        start: "7:30 AM, after an acclimatisation day",
        distance: "About 50–60 km for the local circuit; confirm the exact order and road condition with your driver.",
        travelTime: "Official tourism lists Langza 16 km, Hikkim 17 km and Komic 18 km from Kaza. Total time is a planning estimate; allow 3–4 hours of driving on high roads.",
        duration: "About 8–9 hours including village visits and lunch",
        note: "Choose this instead of the east circuit for the day. The high elevation can affect visitors; shorten the route if anyone feels unwell.",
        stops: [
          { name: "Langza", transfer: "Kaza → Langza: about 16 km", timeOnSite: "1.5 hours", description: "See the Buddha statue and village setting." },
          { name: "Hikkim", transfer: "Continue on the high-village road; distance varies by route", timeOnSite: "45–60 minutes", description: "Visit the village and post office when open." },
          { name: "Komic and Tangyud Monastery", transfer: "Continue to Komic; about 18 km from Kaza overall", timeOnSite: "1.5 hours", description: "Allow a gentle walk and a meal break before returning." },
          { name: "Return to Kaza", transfer: "Return by the open local road", timeOnSite: "Road buffer", description: "Confirm the route locally before departure." },
        ],
      },
    ],
    multiDayNote: "Spiti is a multi-day destination. Dhankar and its lake, Tabo, Pin Valley and the Manali-side route should be planned as separate days or overnight legs. Do not attempt to combine all listed villages in one day.",
    sources: [
      { label: "Himachal Tourism: Spiti distances, season and road access", url: "https://himachaltourism.gov.in/destination/spiti-valley/" },
      { label: "Himachal Tourism: monasteries and high-village notes", url: "https://himachaltourism.gov.in/destination/monasteries/" },
    ],
  },
  {
    slug: "kinnaur",
    name: "Kinnaur",
    intro: "A vast mountain district of orchard villages, the Sutlej and Baspa valleys, and high Himalayan views. Distances between bases are substantial, so plan local day loops from Kalpa or Sangla instead of trying to cross the district in a day.",
    bestTime: "April to October is the main sightseeing period. Winter can bring freezing temperatures and road disruption; check local conditions before travel.",
    heroPhotoKey: "kinnaur/kinnaur.jpg",
    attractions: [
      { name: "Kalpa", description: "A hillside town known for traditional temples, a Buddhist gompa and views of Kinner Kailash.", photoKey: "kinnaur/kalpa-kinnaur.jpg", distance: "About 13 km uphill from Reckong Peo." },
      { name: "Roghi", description: "A small village above Kalpa with traditional houses and dramatic valley views.", photoKey: "kinnaur/roghi-kinnaur.jpg", distance: "A local drive from Kalpa; exact road distance depends on the entry point." },
      { name: "Sangla", description: "The main village in the Baspa Valley, surrounded by orchards and high mountain slopes.", photoKey: "kinnaur/sangla-kinnaur.jpg", distance: "About 38 km from Reckong Peo." },
      { name: "Chitkul", description: "A high village at the end of the Baspa Valley road, close to the river and alpine scenery.", photoKey: "kinnaur/chitkul-kinnaur.jpg", distance: "About 65 km from Reckong Peo and 25 km from Sangla." },
      { name: "Kamru Fort", description: "A historic wooden fort and temple complex overlooking Sangla village.", photoKey: "kinnaur/kamru-fort-kinnaur.jpg", distance: "Near Sangla; local access is by a short uphill walk." },
      { name: "Batseri", description: "A traditional Baspa Valley village known for timber-and-stone architecture and orchards.", photoKey: "kinnaur/batseri-kinnaur.jpg", distance: "On the Sangla–Chitkul valley road; confirm the local turn-off." },
      { name: "Rakchham", description: "A scenic village between Sangla and Chitkul beside the Baspa River.", photoKey: "kinnaur/rakchham-kinnaur.jpg", distance: "Between Sangla and Chitkul; road distance varies with the exact stop." },
    ],
    dayRoutes: [
      {
        title: "Kalpa and Roghi village day",
        base: "Kalpa / Reckong Peo",
        start: "9:00 AM from Kalpa",
        distance: "Kalpa is about 13 km from Reckong Peo; the exact Kalpa–Roghi road loop is not consistently published.",
        travelTime: "Allow 3–4 hours for local roads, walks and viewpoint stops; confirm current access with your host or driver.",
        duration: "About 5–6 hours at an easy pace",
        note: "Keep this day in the Kalpa area. Do not add Sangla or Chitkul: those are separate valleys and require a different base.",
        stops: [
          { name: "Kalpa village and temples", transfer: "Begin in Kalpa; walk within the village", timeOnSite: "2 hours", description: "Visit local temples and viewpoints, weather permitting." },
          { name: "Reckong Peo", transfer: "Kalpa → Reckong Peo: about 13 km", timeOnSite: "1 hour", description: "Use the town for supplies and a meal break." },
          { name: "Roghi village", transfer: "Continue on the local road above Kalpa; confirm distance locally", timeOnSite: "1–1.5 hours", description: "Walk slowly through the village and return before dusk." },
        ],
      },
      {
        title: "Sangla–Rakchham–Chitkul valley route",
        base: "Sangla",
        start: "8:00 AM from Sangla",
        distance: "About 50 km return between Sangla and Chitkul, plus local village turn-offs.",
        travelTime: "Sangla to Chitkul is about 25 km one way. Allow 3–4 hours of total driving as a conservative planning estimate; road conditions can change this substantially.",
        duration: "About 7–8 hours including stops and lunch",
        note: "This is a one-day valley outing from Sangla, not a same-day transfer from Kalpa. Check road status and leave a generous daylight buffer.",
        stops: [
          { name: "Kamru Fort and Sangla", transfer: "Start in Sangla; short local walk to Kamru Fort", timeOnSite: "1.5 hours", description: "Explore the fort area before heading up-valley." },
          { name: "Batseri and Rakchham", transfer: "Follow the Baspa Valley road toward Chitkul", timeOnSite: "1.5–2 hours combined", description: "Choose brief village walks and river viewpoints." },
          { name: "Chitkul", transfer: "Sangla → Chitkul: about 25 km one way", timeOnSite: "1.5–2 hours", description: "Visit the village and Baspa River, then return to Sangla." },
        ],
      },
    ],
    multiDayNote: "Kinnaur needs multiple days to cover both the Kalpa–Reckong Peo side and the Sangla–Chitkul side. The routes above are alternatives from separate bases; avoid crossing between them as a same-day sightseeing add-on.",
    sources: [
      { label: "Himachal Tourism: Kinnaur distances and seasonal advice", url: "https://himachaltourism.gov.in/destination/kinnaur/" },
      { label: "District Kinnaur: places of interest", url: "https://hpkinnaur.nic.in/places-of-interest/" },
      { label: "District Kinnaur: road transport and local services", url: "https://hpkinnaur.nic.in/how-to-reach/" },
    ],
  },
  {
    slug: "chitkul",
    name: "Chitkul",
    intro: "A high village at the end of the Baspa Valley road, best enjoyed slowly by the river and through nearby villages. Use Sangla as the practical service base and avoid late-day driving on the mountain road.",
    bestTime: "May to October is the usual visiting window. Snow, rain or road closures can affect access outside the main season; evenings remain cold even in summer.",
    heroPhotoKey: "chitkul/chitkul.jpg",
    attractions: [
      { name: "Baspa River", description: "A clear, fast-flowing Himalayan river beside the village, with beautiful but cold water and a fragile riverside environment.", photoKey: "chitkul/baspa-river-chitkul.jpg", distance: "Beside Chitkul village; stay within safe, marked areas." },
      { name: "Sangla", description: "The larger Baspa Valley village with shops, accommodation and access to Kamru Fort.", photoKey: "chitkul/sangla-kinnaur.jpg", distance: "About 25 km by road from Chitkul." },
      { name: "Rakchham", description: "A quiet river village and scenic stop on the road between Chitkul and Sangla.", photoKey: "chitkul/rakchham-kinnaur.jpg", distance: "On the Chitkul–Sangla road; use local directions for the exact stop." },
      { name: "Batseri", description: "A traditional village among the orchards of the Baspa Valley.", photoKey: "chitkul/batseri-kinnaur.jpg", distance: "On the Sangla–Chitkul road; exact distance from Chitkul varies by entry." },
      { name: "Kamru Fort", description: "A hilltop fort and temple complex overlooking Sangla, reached by a short uphill walk.", photoKey: "chitkul/kamru-fort-kinnaur.jpg", distance: "Near Sangla, about 25 km from Chitkul by road." },
      { name: "Bering Nag Temple", description: "A locally revered temple in Sangla associated with the valley’s seasonal fairs and traditions.", photoKey: "chitkul/bering-nag-temple-sangla.jpg", distance: "In Sangla, about 25 km from Chitkul by road." },
    ],
    dayRoutes: [{
      title: "Chitkul village and Baspa Valley",
      base: "Chitkul (or Sangla if staying lower in the valley)",
      start: "8:30 AM from Chitkul",
      distance: "Chitkul–Sangla is about 25 km one way; roughly 50 km return, plus local stops.",
      travelTime: "Allow 3–4 hours total driving as a planning estimate for the return trip and village turn-offs; it is not a live-verified drive time.",
      duration: "About 6–8 hours depending on whether you return to Sangla",
      note: "If sleeping in Chitkul, spend the day locally and include Rakchham only if road and weather are good. If starting in Sangla, leave early and return before dark.",
      stops: [
        { name: "Chitkul village and Bering Nag Temple", transfer: "Walk within Chitkul", timeOnSite: "1–1.5 hours", description: "Explore the village respectfully and check local opening arrangements." },
        { name: "Baspa River", transfer: "Walk from the village to safe riverside viewpoints", timeOnSite: "45–60 minutes", description: "Stay well back from the fast, cold water." },
        { name: "Rakchham", transfer: "Chitkul → Rakchham → Sangla on the valley road", timeOnSite: "1–1.5 hours", description: "Pause for a short walk and lunch; avoid rushing the return." },
        { name: "Batseri and Kamru Fort", transfer: "Continue to Sangla; local turn-offs and uphill access", timeOnSite: "1.5–2 hours", description: "Choose one or both according to daylight and road conditions." },
      ],
    }],
    multiDayNote: "Chitkul is remote. Pairing Chitkul with Sangla and Rakchham is possible in a long day from Sangla, but Kinnaur’s Kalpa side and the Spiti route need separate travel days. Overnight in the valley for a less rushed visit.",
    sources: [
      { label: "Himachal Tourism: Kinnaur distances and Chitkul", url: "https://himachaltourism.gov.in/destination/kinnaur/" },
      { label: "District Kinnaur: places of interest", url: "https://hpkinnaur.nic.in/places-of-interest/" },
    ],
  },
  {
    slug: "bir-billing",
    name: "Bir Billing",
    intro: "A welcoming Kangra Valley base for paragliding, Tibetan monasteries, cafés and village life. Bir is the landing area; Billing is the high take-off point, linked by a winding mountain road.",
    bestTime: "The region is visitable year-round, though clear spring and autumn days are often best for views. Paragliding depends on operator schedules, weather and safety conditions.",
    heroPhotoKey: "bir-billing/bir-billing.jpg",
    attractions: [
      { name: "Billing", description: "The high-altitude paragliding take-off point with panoramic views over the Kangra Valley.", photoKey: "bir-billing/billing-paragliding-himachal.jpg", distance: "About 14 km uphill by road from Bir; allow extra time for the winding road." },
      { name: "Bir Landing Site", description: "The broad landing field where tandem flights from Billing typically finish.", photoKey: "bir-billing/bir-landing-site.jpg", distance: "In Bir; local transfer from the Tibetan Colony area." },
      { name: "Sherab Ling Monastery", description: "A Tibetan Buddhist monastery in the forested hills above Bir, with a calm, contemplative setting.", photoKey: "bir-billing/sherab-ling-monastery-bir.jpg", distance: "Outside central Bir; check local road access and visitor hours." },
      { name: "Chokling Monastery", description: "A monastery in Bir’s Tibetan settlement, notable for its stupa and large statue of Padmasambhava.", photoKey: "bir-billing/chokling-monastery-bir.jpg", distance: "In the Tibetan Colony area of Bir." },
      { name: "Baijnath Temple", description: "A historic stone Shiva temple in Baijnath, an easy cultural outing from Bir or Palampur.", photoKey: "bir-billing/baijnath-temple-himachal.jpg", distance: "About 16 km from Palampur; confirm the route from Bir." },
      { name: "Palpung Sherabling", description: "A Tibetan Buddhist monastery complex in the Bhattu area, known for its hill setting and retreat atmosphere.", photoKey: "bir-billing/palpung-sherabling-monastery.jpg", distance: "West of Bir; confirm current access before visiting." },
      { name: "Tibetan Colony", description: "A lively neighbourhood of cafés, craft shops, monasteries and Tibetan cultural institutions.", photoKey: "bir-billing/tibetan-colony-bir.jpg", distance: "In Bir, within a short local walk or ride." },
    ],
    dayRoutes: [{
      title: "Bir village, monasteries and Billing viewpoint",
      base: "Bir",
      start: "8:30 AM from Bir Landing Site",
      distance: "Billing is about 14 km one way from Bir; around 28 km return, plus local village stops.",
      travelTime: "Allow roughly 1–1.5 hours total for the Billing return drive as a planning estimate; the route is winding and timing is weather-dependent.",
      duration: "About 6–7 hours including monasteries and lunch",
      note: "Book any tandem flight separately with a licensed operator and follow their weather decision. A flight’s take-off and landing do not form a self-guided sightseeing loop.",
      stops: [
        { name: "Bir Landing Site", transfer: "Begin in Bir; short local walk", timeOnSite: "30–45 minutes", description: "Watch activity from designated public areas and keep clear of landing operations." },
        { name: "Tibetan Colony and Chokling Monastery", transfer: "Walk within Bir", timeOnSite: "1.5 hours", description: "Explore the settlement and visit respectfully when open." },
        { name: "Sherab Ling Monastery", transfer: "Local road transfer; confirm access", timeOnSite: "1–1.5 hours", description: "Allow time for a quiet visit and return drive." },
        { name: "Billing viewpoint", transfer: "Bir → Billing: about 14 km uphill", timeOnSite: "1–1.5 hours", description: "Enjoy the take-off views; return to Bir before dusk." },
      ],
    }],
    multiDayNote: "Baijnath Temple and Palpung Sherabling make good separate outings if you want unhurried monastery visits. Do not schedule a tandem flight and a fixed all-day sightseeing loop without checking the operator’s weather and pickup plan.",
    sources: [
      { label: "Himachal Tourism: Bir, monasteries and Tibetan Colony", url: "https://himachaltourism.gov.in/destination/monasteries/" },
      { label: "Himachal Tourism: Bir–Billing distances and take-off/landing points", url: "https://himachaltourism.gov.in/nai-raahein-nai-manzilein/" },
      { label: "Himachal Tourism: Palampur and Baijnath distances", url: "https://himachaltourism.gov.in/destination/palampur/" },
    ],
  },
  {
    slug: "chamba",
    name: "Chamba",
    intro: "A historic town above the Ravi River, known for carved temples, its museum, palace heritage and the open Chaugan. Khajjiar and Kalatop make a scenic separate hill outing from the town.",
    bestTime: "March to June and September to November are pleasant for town walks and sightseeing. Winter is colder at higher points; check road conditions before a Khajjiar or Chamera outing.",
    heroPhotoKey: "chamba/chamba-himachal-pradesh.jpg",
    attractions: [
      { name: "Laxmi Narayan Temple", description: "A celebrated 10th-century temple complex with shikhara towers and finely carved details.", photoKey: "chamba/laxmi-narayan-temple-chamba.jpg", distance: "In central Chamba town." },
      { name: "Bhuri Singh Museum", description: "A museum of Chamba’s art, history, miniature paintings, textiles and local heritage.", photoKey: "chamba/bhuri-singh-museum-chamba.jpg", distance: "In central Chamba; check opening days before visiting." },
      { name: "Rang Mahal", description: "A distinctive former palace building associated with Chamba’s royal history and crafts.", photoKey: "chamba/rang-mahal-chamba.jpg", distance: "In the old town area; access to interiors may vary." },
      { name: "Chaugan", description: "A broad central meadow and gathering place used for local events and relaxed walks.", photoKey: "chamba/chaugan-chamba.jpg", distance: "In the heart of Chamba town." },
      { name: "Khajjiar", description: "A forest-ringed meadow and lake known for its open views and Khajji Nag temple.", photoKey: "chamba/khajjiar-himachal-pradesh.jpg", distance: "About 26 km from Chamba by road." },
      { name: "Kalatop", description: "A forested sanctuary landscape of deodar and oak between Dalhousie and Khajjiar.", photoKey: "chamba/kalatop-khajjiar-sanctuary.jpg", distance: "On the hill road between Dalhousie and Khajjiar; confirm the exact access point." },
      { name: "Chamera Lake", description: "A reservoir on the Ravi River with scenic viewpoints and seasonal boating activities.", photoKey: "chamba/chamera-lake-chamba.jpg", distance: "About 40 km from Chamba; boating availability is seasonal." },
    ],
    dayRoutes: [{
      title: "Chamba old town and Khajjiar",
      base: "Chamba town",
      start: "8:00 AM from central Chamba",
      distance: "About 52 km return to Khajjiar, plus the Kalatop access road and short town walks.",
      travelTime: "Khajjiar is about 26 km from Chamba. Allow 2–3 hours of total mountain driving as a planning estimate; the exact time depends on road and weather conditions.",
      duration: "About 8–9 hours with the old-town stops, lunch and return drive",
      note: "This is a full day. Chamera Lake is about 40 km from Chamba in another direction, so visit it on a separate day rather than forcing both loops together.",
      stops: [
        { name: "Laxmi Narayan Temple and Chaugan", transfer: "Walk within central Chamba", timeOnSite: "1.5 hours", description: "Start with the main temple complex and the open town green." },
        { name: "Bhuri Singh Museum and Rang Mahal", transfer: "Short walk or local transfer in the old town", timeOnSite: "1.5–2 hours", description: "Check museum opening days and allow time to explore the exhibits." },
        { name: "Kalatop", transfer: "Drive toward the Khajjiar side; confirm the sanctuary approach", timeOnSite: "1–1.5 hours", description: "Choose a short forest walk and follow sanctuary guidance." },
        { name: "Khajjiar", transfer: "Chamba → Khajjiar: about 26 km one way", timeOnSite: "1.5–2 hours", description: "Take a meadow walk and return to Chamba with daylight." },
      ],
    }],
    multiDayNote: "Chamba town and Khajjiar can make one long day. Chamera Lake is a separate outing, and combining Chamba, Dalhousie, Khajjiar and the lake is more comfortable over multiple days.",
    sources: [
      { label: "Himachal Tourism: Chamba distances, Khajjiar and Chamera Lake", url: "https://himachaltourism.gov.in/destination/chamba/" },
      { label: "District Chamba: places of interest and Kalatop", url: "https://hpchamba.nic.in/places-of-interest/" },
    ],
  },
];

const attractionExplorationTimes: Record<string, string> = {
  "Manikaran Sahib": "1.5–2 hours",
  Chalal: "About 2–2.5 hours including the walk from Kasol",
  Katagla: "1–2 hours; local walking time varies",
  Tosh: "2–3 hours in the village, excluding the road journey",
  Pulga: "1–2 hours in the village, excluding the uphill walk",
  Kalga: "1–2 hours in the village, excluding the uphill walk",
  Barshaini: "30–60 minutes for a short stop",
  Grahan: "A full hiking day; village time is additional",
  "Mall Road": "1–2 hours",
  "Christ Church": "30–45 minutes",
  "Gilbert Trail": "1.5–2 hours for a short out-and-back walk",
  "Sunset Point": "30–45 minutes",
  "Monkey Point": "About 1.5–2.5 hours including the uphill approach and access checks",
  "Lover’s Lane": "45–60 minutes for a relaxed walk",
  "Gurkha Fort": "1–2 hours on site; allow separate travel time",
  Dharampur: "1–2 hours for a short visit",
  "Naggar Castle": "1–1.5 hours",
  "Jana Waterfall": "1.5–2.5 hours including the local approach walk",
  Raison: "1–2 hours for a relaxed riverside stop",
  Kais: "1–2 hours for a village visit",
  "Bijli Mahadev": "About 3–5 hours including the uphill walk",
  "Vaishno Devi Temple": "45–90 minutes",
  "Raghunath Temple": "30–60 minutes",
  "Sultanpur Palace": "30–60 minutes; access may require permission",
  "Key Monastery": "1–2 hours",
  Kibber: "1–2 hours for a village visit",
  "Chicham Bridge": "30–45 minutes at safe public viewpoints",
  Langza: "1–2 hours",
  Hikkim: "45–90 minutes; post-office access depends on opening",
  Komic: "1–2 hours",
  Dhankar: "1–2 hours for the monastery; the lake hike needs several additional hours",
  Kalpa: "2–4 hours for village walks and viewpoints",
  Roghi: "1–2 hours for a village walk",
  Sangla: "2–3 hours for village and valley stops",
  Chitkul: "2–4 hours for the village and riverside area",
  "Kamru Fort": "1–2 hours including the uphill walk",
  Batseri: "1–2 hours for a village stop",
  Rakchham: "1–2 hours for a village and riverside stop",
  "Baspa River": "30–60 minutes at a safe public riverside area",
  "Bering Nag Temple": "30–60 minutes",
  Billing: "2–3 hours including the local transfer and launch-area visit",
  "Bir Landing Site": "30–60 minutes; allow more time if waiting for a flight landing",
  "Sherab Ling Monastery": "1.5–2.5 hours",
  "Chokling Monastery": "30–60 minutes",
  "Baijnath Temple": "1–2 hours",
  "Palpung Sherabling": "1.5–2.5 hours",
  "Tibetan Colony": "1.5–2.5 hours for a slow neighbourhood walk",
  "Laxmi Narayan Temple": "1–2 hours",
  "Bhuri Singh Museum": "1–2 hours; confirm opening days",
  "Rang Mahal": "45–90 minutes; interior access may vary",
  Chaugan: "30–60 minutes",
  Khajjiar: "2–3 hours",
  Kalatop: "2–4 hours for a short forest visit and walk",
  "Chamera Lake": "2–3 hours; activity availability is seasonal",
};

export const destinations: Destination[] = destinationRecords.map((destination) => ({
  ...destination,
  attractions: destination.attractions.map((attraction) => ({
    ...attraction,
    explorationTime: attractionExplorationTimes[attraction.name],
  })),
}));

export const getDestinationBySlug = (slug: string) => destinations.find((destination) => destination.slug === slug);
