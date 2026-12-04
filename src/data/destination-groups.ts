export type DestinationGroupLocation = {
  name: string;
  description: string;
  experience: string;
  explorationTime: string;
  activities: string[];
  photoKey?: string;
};

export type DestinationGroup = {
  id: string;
  title: string;
  locations: DestinationGroupLocation[];
};

const place = (
  name: string,
  description: string,
  experience: string,
  explorationTime: string,
  activities: string[],
  photoKey?: string,
): DestinationGroupLocation => ({ name, description, experience, explorationTime, activities, photoKey });

export const destinationGroups: DestinationGroup[] = [
  {
    id: "shimla",
    title: "Shimla and nearby hills",
    locations: [
      place("Kasauli", "A compact colonial-era hill town in Solan district with forest trails and historic streets.", "Slow walks, church architecture and pine-covered viewpoints.", "2–4 hours", ["Walking", "Photography"], "kasauli/kasauli.jpg"),
      place("Chail", "A quiet hill settlement known for its former palace, forest surroundings and Chail Wildlife Sanctuary.", "Explore the palace area and enjoy wooded hill scenery.", "2–4 hours", ["Heritage", "Nature walks"], "shimla/chail-palace.jpg"),
      place("Kufri", "A mountain stop near Shimla with a nature park, open views and seasonal snow experiences.", "Visit the Himalayan Nature Park or take a short viewpoint walk.", "2–4 hours", ["Nature", "Seasonal snow"], "shimla/kufri-view.jpg"),
      place("Narkanda", "A high hill town on the Shimla–Kinnaur route, with orchards and access toward Hatu Peak.", "See the Sutlej-side mountain landscape; Hatu Peak is a separate uphill outing.", "2–3 hours in town; allow most of a day for Hatu Peak", ["Photography", "Hiking"], "shimla/narkanda.jpg"),
      place("Mashobra", "A forested village east of Shimla with nature trails and the Craignano area.", "Take a quiet forest walk and enjoy the wooded ridge setting.", "2–3 hours", ["Nature walks", "Photography"], "shimla/mashobra.jpg"),
      place("Naldehra", "A wooded ridge area outside Shimla, known for its golf course and cedar scenery.", "Walk among the deodar trees; golf access and play depend on local arrangements.", "2–3 hours", ["Walking", "Golf by arrangement"], "shimla/naldehra.jpg"),
      place("Theog", "A hill town and orchard region on the road east of Shimla.", "Use it as a relaxed local stop for valley views and a town walk.", "1–2 hours", ["Village walks", "Photography"], "shimla/theog.jpg"),
      place("Fagu", "A small highland settlement above Shimla with orchard country and broad mountain views.", "Enjoy the landscape and a short village-side walk.", "1–2 hours", ["Photography", "Village walks"], "shimla/fagu.jpg"),
      place("Jakhu Temple", "A hilltop Hanuman temple above central Shimla, reached on foot or by the ropeway when operating.", "Visit the temple respectfully and take in the city views.", "1–2 hours, plus uphill travel", ["Temple visit", "Walking"], "shimla/jakhu-temple.jpg"),
      place("The Ridge, Shimla", "A broad open promenade at the heart of Shimla’s historic centre.", "See the town’s landmark skyline and walk between the Ridge and nearby heritage streets.", "1–2 hours", ["Heritage walk", "Photography"], "shimla/ridge.jpg"),
      place("Mall Road", "Shimla’s central pedestrian shopping and social street, lined with heritage buildings and cafés.", "Browse local crafts and take an easy town walk.", "1–3 hours", ["Shopping", "Food", "Walking"], "shimla/ridge.jpg"),
    ],
  },
  {
    id: "manali",
    title: "Manali and the Kullu Valley",
    locations: [
      place("Kasol", "A Parvati Valley village beside the river, with cafés and access to nearby walking trails.", "Walk by the river and explore the small market area.", "2–4 hours", ["Village walks", "Food", "Photography"], "kasol/kasol.jpg"),
      place("Kullu", "A Beas-side valley town and district centre with temples, river scenery and local markets.", "Explore the town and its cultural sites; rafting depends on operator and river conditions.", "2–4 hours", ["Culture", "Food", "River rafting when permitted"], "kullu/kullu.jpg"),
      place("Manikaran Sahib", "A Sikh pilgrimage complex in Parvati Valley, known for its gurdwara and natural hot springs.", "Visit respectfully and follow the gurdwara’s visitor guidance.", "1–2 hours", ["Pilgrimage", "Culture"], "kasol/manikaran-sahib.jpg"),
      place("Solang Valley", "An alpine side valley north of Manali with mountain views and seasonal outdoor activities.", "Choose walks or operator-run activities according to weather and safety conditions.", "2–4 hours, longer for activities", ["Nature", "Seasonal adventure"], "manali/solang-valley.jpg"),
      place("Atal Tunnel", "A high-altitude road tunnel connecting the Manali side with Lahaul; it is a transport link, not an attraction zone to stop inside.", "Travel through the tunnel and use only designated stops beyond it.", "Transit time varies; allow a separate Lahaul outing", ["Scenic drive", "Photography at permitted areas"], "manali/atal-tunnel.jpg"),
      place("Sissu", "A Lahaul village beyond the Atal Tunnel, set among high mountain scenery and seasonal streams.", "Explore the village and public viewpoints; conditions vary with snow and road access.", "2–3 hours", ["Village walks", "Photography", "Nature"], "manali/sissu.jpg"),
      place("Naggar", "A historic village above the Beas Valley, associated with Naggar Castle and the Roerich estate.", "Visit the castle and nearby cultural sites at an unhurried pace.", "2–4 hours", ["Heritage", "Art", "Photography"], "kullu/naggar-castle.jpg"),
      place("Old Manali", "A walkable neighbourhood above central Manali with traditional lanes, cafés and the Manu Temple area.", "Take a slow lane walk and sample local food.", "2–3 hours", ["Village walks", "Food", "Culture"], "manali/old-manali.jpg"),
      place("Tosh", "A high village in upper Parvati Valley reached from Barshaini by a steep local road and/or walk.", "Enjoy village views and short walks; check local access before setting out.", "Half day; longer if walking", ["Village walks", "Photography"], "kasol/tosh.jpg"),
      place("Jana Waterfall", "A forest waterfall near Naggar in Kullu district, reached by a local approach and walk.", "Combine the waterfall with a gentle nature outing; footing can be uneven.", "2–3 hours including approach", ["Nature walk", "Photography"], "kullu/jana-waterfall-kullu.jpg"),
      place("Hampta Valley", "A mountain trekking area west of Manali, with routes that vary from valley walks to the high Hampta Pass crossing.", "Use a registered guide for longer routes; the pass trek is a multi-day activity.", "Half day for a short walk; several days for the pass trek", ["Trekking", "Camping with permitted operators"], "manali/hampta-valley.jpg"),
    ],
  },
  {
    id: "kinnaur",
    title: "Kinnaur and the Baspa Valley",
    locations: [
      place("Kalpa", "A hillside village above Reckong Peo with views toward the Kinner Kailash range and local monasteries.", "Walk around the village and visit local heritage sites respectfully.", "2–4 hours", ["Village walks", "Culture", "Photography"], "kinnaur/kalpa-kinnaur.jpg"),
      place("Sangla Valley", "A Baspa River valley of orchards and traditional villages, reached from the Karchham turnoff.", "Explore the valley villages and use Sangla as a practical overnight base.", "Half day or more", ["Village walks", "Photography", "Local food"], "kinnaur/sangla-kinnaur.jpg"),
      place("Chitkul", "A high village at the end of the Baspa Valley road, surrounded by river and mountain scenery.", "Walk through the village and stay within safe public riverside areas.", "2–4 hours", ["Village walks", "Photography", "Nature"], "chitkul/chitkul.jpg"),
      place("Reckong Peo", "Kinnaur’s district headquarters and a transport base below Kalpa.", "Use the town for local services, markets and onward travel planning.", "1–3 hours", ["Local markets", "Travel stop"], "kinnaur/reckong-peo.jpg"),
      place("Nako", "A high village on the Kinnaur–Spiti route, known for its lake and Buddhist monastery.", "Visit the lake and monastery quietly; acclimatize before strenuous activity.", "2–3 hours", ["Monastery visit", "Village walk", "Photography"], "kinnaur/nako-village.jpg"),
      place("Ribba", "A Kinnaur village in the Sutlej valley with traditional settlement and orchard scenery.", "Take a respectful village walk and observe local architecture.", "1–2 hours", ["Village walks", "Photography"]),
      place("Roghi Village", "A traditional village above the Sutlej valley near Kalpa, reached by a narrow mountain road.", "Walk through the village and enjoy the high valley views.", "1–2 hours", ["Village walks", "Photography"], "kinnaur/roghi-kinnaur.jpg"),
      place("Kamru Fort", "A historic fort and temple complex above Sangla, reached by a short uphill walk.", "Explore the complex respectfully and follow local entry customs.", "1–2 hours including the uphill walk", ["Heritage", "Temple visit"], "chitkul/kamru-fort-kinnaur.jpg"),
      place("Baspa Valley", "The river valley linking Karchham, Sangla, Rakchham and Chitkul.", "Plan scenic stops along the valley road rather than treating the whole valley as a single stop.", "At least one full day to explore selected villages", ["Scenic drive", "Village walks", "Photography"], "chitkul/baspa-river-chitkul.jpg"),
      place("Rakchham", "A small Baspa Valley village and scenic stop between Sangla and Chitkul.", "Pause for a short walk and river-valley views; keep clear of fast water.", "1–2 hours", ["Village walks", "Photography"], "kinnaur/rakchham-kinnaur.jpg"),
    ],
  },
  {
    id: "spiti",
    title: "Spiti Valley",
    locations: [
      place("Kaza", "The main town and service base for the high-altitude Spiti Valley.", "Use Kaza to rest, acclimatize, arrange local transport and explore the town.", "Half day for the town; allow acclimatization time", ["Local food", "Markets", "Acclimatization"], "spiti-valley/kaza.jpg"),
      place("Key Monastery", "A hilltop Tibetan Buddhist monastery above the Spiti River, with historic murals and views.", "Visit quietly and follow monastery guidance; allow time for the steep approach.", "1–2 hours", ["Monastery visit", "Culture", "Photography"], "spiti-valley/key-monastery-spiti.jpg"),
      place("Kibber", "A high Spiti village and starting point for local walks and wildlife-aware excursions.", "Explore the settlement and landscape; wildlife sightings are never guaranteed.", "2–3 hours", ["Village walks", "Wildlife observation"], "spiti-valley/kibber-spiti.jpg"),
      place("Langza", "A high village known for its large Buddha statue, fossils and views across the Spiti landscape.", "Walk through the village and observe fossil areas without collecting specimens.", "1–2 hours", ["Village walks", "Photography"], "spiti-valley/langza-spiti.jpg"),
      place("Hikkim", "A remote high village between Kaza and the upper Spiti settlements.", "Visit the village at a slow pace and allow time for the high-altitude road.", "1–2 hours", ["Village walks", "Photography"], "spiti-valley/hikkim-village.jpg"),
      place("Komic (Komik)", "A high settlement above Kaza with a monastery and expansive cold-desert views.", "Visit the monastery and village respectfully; avoid strenuous activity while acclimatizing.", "1–2 hours", ["Monastery visit", "Village walks"], "spiti-valley/komic-spiti.jpg"),
      place("Dhankar", "A cliffside monastery and village overlooking the meeting of the Spiti and Pin rivers.", "Explore the monastery; the lake hike is a separate strenuous outing.", "1–2 hours for monastery; half day or more for the lake hike", ["Monastery visit", "Trekking"], "spiti-valley/dhankar-monastery-spiti.jpg"),
      place("Tabo Monastery", "An important historic Buddhist monastery complex in Tabo, with temples and mural heritage.", "Allow a quiet visit and follow photography rules inside sacred spaces.", "1–2 hours", ["Monastery visit", "Culture"], "spiti-valley/tabo-monastery.jpg"),
      place("Pin Valley", "A high Himalayan valley with villages and Pin Valley National Park habitat.", "Use local guidance for valley walks and wildlife viewing; do not approach or feed wildlife.", "A full day for selected villages; longer for treks", ["Nature", "Village walks", "Wildlife observation"], "spiti-valley/pin-valley.jpg"),
      place("Gue Village", "A remote village on the Spiti route, known for its monastery and preserved mummy shrine.", "Visit respectfully and confirm access and opening arrangements locally.", "1–2 hours", ["Culture", "Monastery visit"], "spiti-valley/gue-village.jpg"),
      place("Chandratal Lake (seasonal)", "A high-altitude glacial lake reached by a remote seasonal road and/or trek; access is weather dependent.", "Plan as an overnight or multi-day excursion, check current permissions and road status, and avoid camping outside designated areas.", "At least 1–2 days including travel and acclimatization", ["Trekking", "Photography", "Camping only where permitted"], "spiti-valley/chandratal.jpg"),
    ],
  },
  {
    id: "dalhousie-chamba",
    title: "Dalhousie and Chamba",
    locations: [
      place("Dalhousie", "A hill town spread across five ridges, with colonial architecture, forest paths and mountain views.", "Explore the town centre and nearby woodland trails.", "Half day or more", ["Heritage walks", "Shopping", "Photography"], "chamba/dalhousie-town.jpg"),
      place("Khajjiar", "A forest-ringed meadow near Dalhousie and Chamba, with a small lake and Khajji Nag temple.", "Take an easy meadow walk and visit the temple respectfully.", "2–3 hours", ["Walking", "Photography", "Temple visit"], "chamba/khajjiar-himachal-pradesh.jpg"),
      place("Chamba", "A historic Ravi-side town known for temple architecture, miniature art and the Chaugan.", "Explore the old town, temples and museum at an unhurried pace.", "Half day or more", ["Heritage", "Museum", "Local crafts"], "chamba/chamba-himachal-pradesh.jpg"),
      place("Bharmour", "A historic high valley town and gateway to the Chaurasi temple complex and Manimahesh region.", "Visit the temple complex; the Manimahesh pilgrimage is a separate demanding trek.", "2–4 hours in town; multiple days for Manimahesh", ["Heritage", "Temple visit", "Trekking"], "chamba/bharmour.jpg"),
      place("Chamera Lake", "A reservoir on the Ravi River between Chamba and Dalhousie, with scenic viewpoints.", "Enjoy the lakeside scenery; water activities depend on current operation and conditions.", "2–3 hours", ["Photography", "Boating when available"], "chamba/chamera-lake-chamba.jpg"),
      place("Dainkund Peak", "A high viewpoint above Dalhousie, reached by road followed by a walk to the summit area.", "Allow time for the uphill path and check weather before setting out.", "2–3 hours including the walk", ["Hiking", "Photography"], "chamba/dainkund-peak.jpg"),
      place("Kalatop", "A forested sanctuary area between Dalhousie and Khajjiar, with marked nature walks.", "Follow forest rules and use only open trails.", "2–4 hours", ["Nature walks", "Wildlife observation"], "chamba/kalatop.jpg"),
      place("Sach Pass (seasonal)", "A high mountain pass on the Pangi route, subject to seasonal snow and road closure.", "Treat it as a multi-day road journey, verify official road status, and do not plan a fixed crossing date far ahead.", "Multi-day journey; access varies by season", ["Scenic drive", "Photography"], "chamba/sach-pass.jpg"),
      place("Panchpula", "A forested picnic and walking area near Dalhousie, known for streams and local memorials.", "Take a short nature walk and keep to established paths.", "1–2 hours", ["Walking", "Photography"]),
      place("Lakshmi Narayan Temple", "A central Chamba temple complex with historic stone shrines and carved details.", "Visit respectfully and follow local customs and temple timings.", "45–90 minutes", ["Temple visit", "Heritage"], "chamba/laxmi-narayan-temple-chamba.jpg"),
    ],
  },
  {
    id: "dharamshala",
    title: "Dharamshala and Kangra",
    locations: [
      place("McLeodganj", "Dharamshala’s upper town, known for Tibetan culture, monasteries, cafés and forested surroundings.", "Visit cultural sites and explore the town on foot.", "Half day or more", ["Culture", "Monastery visits", "Local food"], "dharamshala/mcleodganj.jpg"),
      place("Bhagsunag", "A village above McLeodganj with a temple and a waterfall reached by a popular walking route.", "Visit the temple and take the waterfall path only when conditions are safe.", "2–3 hours", ["Temple visit", "Walking", "Photography"], "dharamshala/bhagsu-waterfall.jpg"),
      place("Triund", "A high meadow below the Dhauladhar range reached by a strenuous uphill trek from the McLeodganj area.", "Plan as a full-day hike or overnight trek with suitable gear and local guidance.", "Full day; overnight trips take longer", ["Trekking", "Camping where permitted"], "dharamshala/triund.jpg"),
      place("Naddi", "A village viewpoint above McLeodganj with broad views toward the Dhauladhar range.", "Take a short viewpoint walk and check visibility before visiting.", "1–2 hours", ["Photography", "Village walks"], "dharamshala/naddi.jpg"),
      place("Dharamkot", "A quiet hillside settlement above McLeodganj with forest walks and small cafés.", "Explore on foot and use it as a trailhead only after checking route conditions.", "2–3 hours", ["Walking", "Food", "Nature"], "dharamshala/dharamkot.jpg"),
      place("Palampur", "A Kangra Valley town surrounded by tea gardens, with views toward the Dhauladhar mountains.", "Walk among tea-growing areas and visit local cultural sites.", "Half day or more", ["Tea gardens", "Food", "Photography"], "dharamshala/palampur-tea.jpg"),
      place("Chamunda Devi Temple", "A major Hindu temple beside the Baner River, set against the Dhauladhar foothills.", "Visit respectfully and check local festival and access arrangements.", "1–2 hours", ["Temple visit", "Culture"], "dharamshala/chamunda-devi-temple.jpg"),
      place("Bir Billing", "Bir is the landing area and Billing the high take-off point for paragliding in Kangra.", "Watch from designated public areas; tandem flights depend on licensed operators and weather.", "Half day for the area; allow extra time for a flight", ["Paragliding when conditions allow", "Monastery visits", "Food"], "bir-billing/bir-billing.jpg"),
      place("Andretta", "A quiet Kangra village associated with pottery, art and a rural creative community.", "Check workshop or gallery opening arrangements before travelling.", "2–3 hours", ["Arts and crafts", "Village walks"], "dharamshala/andretta.jpg"),
      place("Kareri Lake", "A high mountain lake in the Dhauladhar range reached by a demanding trek from the Kareri area.", "Prepare for a long hike, changing weather and high-altitude conditions; a guide is advisable.", "At least a full day; often an overnight trek", ["Trekking", "Camping where permitted"], "dharamshala/kareri-lake.jpg"),
      place("Kangra Fort", "A historic hilltop fort above the Banganga valley, with archaeological remains and valley views.", "Explore the fort route and museum areas at a steady pace.", "2–3 hours", ["Heritage", "Museum", "Photography"], "dharamshala/kangra-fort.jpg"),
    ],
  },
];

const groupIdByDestinationSlug: Record<string, string> = {
  kasol: "manali",
  kasauli: "shimla",
  kullu: "manali",
  "spiti-valley": "spiti",
  kinnaur: "kinnaur",
  chitkul: "kinnaur",
  "bir-billing": "dharamshala",
  chamba: "dalhousie-chamba",
};

export function getDestinationGroupForSlug(slug: string) {
  const groupId = groupIdByDestinationSlug[slug];
  return destinationGroups.find((group) => group.id === groupId);
}
