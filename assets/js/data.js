/* Safe Sphere — prototype mock data.
   Single source for every screen so numbers never disagree (audit M1).
   Region: Barabanki, Uttar Pradesh (Ghaghra flood plain). */

window.SS_DATA = {
  responder: {
    name: "Gautham Haran",
    initials: "GH",
    id: "NDRF-2468",
    role: "Field Responder",
    org: "NDRF · 9th Battalion",
    zone: "Barabanki, Uttar Pradesh",
    email: "gautham.haran@ndrf.gov.in",
    phone: "+91 94723 58650",
    admin: "Anand Verma",
    // Profile: the PDF repeated the responder's own number as the emergency contact (audit M9)
    emergencyContact: { name: "Priya Haran", relation: "Sister", phone: "+91 98765 22041" },
    verification: { status: "Verified", document: "NDRF ID card", verifiedOn: "12 Oct 2026", by: "Anand Verma" },
    // Settings › Signed-in devices
    devices: [
      { id: "d1", name: "This computer", detail: "Chrome on macOS · Barabanki", when: "Active now", current: true },
      { id: "d2", name: "Pixel 7", detail: "Safe Sphere app · Barabanki", when: "Last active 2 h ago" }
    ],
    location: { lat: 26.9268, lng: 81.1952, accuracy: 8 }
  },

  command: { name: "Barabanki Command", officer: "Anand Verma", phone: "+91 52482 22010" },
  emergencyNumber: "112",   // public emergency number shown on the sign-in screens (sample region)

  // "Today" in the sample data is Thu 29 Oct 2026. Missions carry the day they were accepted (`day`),
  // so Home, Reports and Mission history count the same records (audit M1)
  todayDate: "2026-10-29",

  today: {
    alerts: 12, accepted: 4, rescued: 5,
    responseMin: 17, responseDeltaMin: -3,
    fieldTime: "2 h 10 m", streakDays: 3,
    updated: "Updated 1 min ago",
    // change vs. yesterday (response time has its own field above)
    deltas: { alerts: 3, accepted: 1, rescued: 2, zones: 0, fieldMin: 25 }
  },

  // This week (Mon 26 Oct – Sun 1 Nov). Per-day figures that aren't mission records;
  // missions accepted / completed, people rescued and zones covered are counted from `missions` by `day`.
  // Mon was a day off (the streak is Tue–Thu); Fri–Sun haven't happened yet (null)
  week: {
    label: "26 Oct – 1 Nov",
    days: [
      { day: "2026-10-26", short: "Mon", alerts: 0,  responseMin: null, fieldMin: 0 },
      { day: "2026-10-27", short: "Tue", alerts: 9,  responseMin: 23,   fieldMin: 110 },
      { day: "2026-10-28", short: "Wed", alerts: 10, responseMin: 20,   fieldMin: 155 },
      { day: "2026-10-29", short: "Thu", alerts: 12, responseMin: 17,   fieldMin: 130 },
      { day: "2026-10-30", short: "Fri", alerts: null },
      { day: "2026-10-31", short: "Sat", alerts: null },
      { day: "2026-11-01", short: "Sun", alerts: null }
    ]
  },

  // Medical centres people can be handed over to (with the shelters, these are the handover options)
  medical: [
    { name: "Gauzganj PHC", area: "Kursi Road, Gauzganj", km: 1.6 },
    { name: "District Hospital", area: "Barabanki town", km: 7.8 }
  ],

  commandMessages: [
    { kind: "warn", text: "Avoid Karkari bridge — water over the deck", min: 4, from: "Anand Verma" },
    { kind: "info", text: "Boat team B reaches Sarwa by 15:10", min: 12, from: "Anand Verma" }
  ],

  types: {
    medical:    { label: "Medical help", icon: "medical_services" },
    evacuation: { label: "Evacuation",   icon: "directions_run" },
    boat:       { label: "Boat rescue",  icon: "directions_boat" },
    supplies:   { label: "Supplies",     icon: "inventory_2" }
  },

  priorities: {
    critical: { label: "Critical", icon: "warning", rank: 0 },
    high:     { label: "High",     icon: "keyboard_double_arrow_up", rank: 1 },
    low:      { label: "Low",      icon: "remove", rank: 2 }
  },

  stages: ["Accepted", "En route", "On scene", "Completed"],

  missions: [
    {
      id: "MSN-2025-0123", state: "active", stage: 1, etaMin: 6, day: "2026-10-29",
      type: "medical", priority: "critical",
      people: 14, vulnerable: "4 elderly",
      area: "Baitherkhana, Gauzganj", landmark: "St Mary's High School",
      lat: 26.9312, lng: 81.1834, distanceKm: 1.2, reportedMin: 18,
      note: "Four elderly people and others trapped in a basement with rising water.",
      access: "Main road flooded past the market. Approach from the north lane.",
      reporter: { name: "Ritu Singh · local volunteer", phone: "+91 98390 14210" },
      times: ["14:02", "14:05", null, null],
      log: [
        { t: "14:05", text: "You marked En route", icon: "near_me" },
        { t: "14:02", text: "You accepted the mission", icon: "check_circle" },
        { t: "13:58", text: "Command assigned priority Critical", icon: "flag" },
        { t: "13:52", text: "Alert reported by Ritu Singh", icon: "campaign" }
      ]
    },
    {
      id: "ALT-2025-0451", state: "available",
      type: "medical", priority: "critical",
      people: 16, vulnerable: "2 injured",
      area: "Bansjari, Mahuaganj", landmark: "Bansjari Primary School",
      lat: 26.9455, lng: 81.2121, distanceKm: 2.4, reportedMin: 5,
      note: "Two people injured. Water at first-floor level."
    },
    {
      id: "ALT-2025-0453", state: "available",
      type: "boat", priority: "critical",
      people: 30, peoplePlus: true, vulnerable: "Children present",
      area: "Sarwa, Sarwa Block", landmark: "Sarwa Degree College",
      lat: 26.9601, lng: 81.1602, distanceKm: 4.0, reportedMin: 7,
      note: "Group stranded on the college rooftop. Boat required."
    },
    {
      id: "ALT-2025-0452", state: "available",
      type: "evacuation", priority: "high",
      people: 20, vulnerable: "6 under 10",
      area: "Karkari, Haidergarh", landmark: "Haidergarh Orphanage",
      lat: 26.9020, lng: 81.2310, distanceKm: 3.1, reportedMin: 9,
      note: "Ground floor flooded. Staff requesting assisted evacuation."
    },
    {
      id: "ALT-2025-0455", state: "available",
      type: "evacuation", priority: "high",
      people: 12, vulnerable: "",
      area: "Tangrabasuli", landmark: "Palani Water Reservoir",
      lat: 26.9705, lng: 81.2290, distanceKm: 6.2, reportedMin: 31,
      note: "Overflow risk. Families living near the embankment."
    },
    {
      id: "ALT-2025-0454", state: "available",
      type: "supplies", priority: "low",
      people: 8, vulnerable: "",
      area: "Mandro, Narkopi", landmark: "Mandro Community Hall",
      lat: 26.9180, lng: 81.2500, distanceKm: 5.6, reportedMin: 22,
      note: "Drinking water and dry food requested."
    },
    {
      id: "MSN-2025-0119", state: "completed", stage: 3, day: "2026-10-28",
      type: "evacuation", priority: "critical",
      people: 10, vulnerable: "7 disabled",
      area: "Church Street, Bihara", landmark: "Eldeco Disabled Society",
      lat: 26.9390, lng: 81.1700, distanceKm: 2.0, reportedMin: 1440,
      note: "Seven disabled people and others rescued from the roof. Handed over to Community Hall.",
      completedLabel: "Yesterday · 10 rescued", completedOn: "Yesterday",
      times: ["09:12", "09:15", "09:41", "10:55"], rescued: 10, handover: "Community Hall",
      report: "due"
    },
    {
      id: "MSN-2025-0117", state: "completed", stage: 3, day: "2026-10-23",
      type: "boat", priority: "high",
      people: 8, vulnerable: "",
      area: "Dumri, Sarwa", landmark: "Dumri Ghat",
      lat: 26.9550, lng: 81.1500, distanceKm: 4.8, reportedMin: 2880,
      note: "Family of eight moved to Civic Sports Centre.",
      completedLabel: "23 Oct · 8 rescued", completedOn: "23 Oct",
      times: ["16:20", "16:24", "16:58", "17:40"], rescued: 8, handover: "Civic Sports Centre",
      // field report already submitted (shown read-only)
      report: { ref: "FR-2026-0117", submitted: "23 Oct, 18:05", outcome: "All rescued", rescued: 8, handover: "Civic Sports Centre",
                summary: "Family of eight on a rooftop at Dumri Ghat. Reached by boat, all moved to Civic Sports Centre. One child treated for a minor cut on site.", followUp: false }
    },
    // Earlier today (Thu) — reports submitted
    {
      id: "MSN-2025-0122", state: "completed", stage: 3, day: "2026-10-29",
      type: "medical", priority: "high",
      people: 2, vulnerable: "1 pregnant woman",
      area: "Kursi Road, Gauzganj", landmark: "Gauzganj PHC",
      lat: 26.9255, lng: 81.1790, distanceKm: 1.6, reportedMin: 380,
      note: "Pregnant woman and her mother moved to the PHC by boat.",
      completedLabel: "Today · 2 rescued", completedOn: "Today",
      times: ["11:20", "11:24", "11:41", "12:30"], rescued: 2, handover: "Gauzganj PHC",
      report: { ref: "FR-2026-0122", submitted: "Today, 12:44", outcome: "All rescued", rescued: 2, handover: "Gauzganj PHC", summary: "Reached by boat from the north lane. Both moved to Gauzganj PHC; mother checked by the duty nurse." }
    },
    {
      id: "MSN-2025-0121", state: "completed", stage: 3, day: "2026-10-29",
      type: "supplies", priority: "low",
      people: 6, vulnerable: "",
      area: "Mandro, Narkopi", landmark: "Mandro Primary School",
      lat: 26.9160, lng: 81.2460, distanceKm: 5.3, reportedMin: 470,
      note: "Drinking water and dry rations delivered to six families.",
      completedLabel: "Today · supplies delivered", completedOn: "Today",
      times: ["09:48", "09:52", "10:21", "10:58"], rescued: 0, handover: "Stayed in place",
      report: { ref: "FR-2026-0121", submitted: "Today, 11:06", outcome: "Handed to another team", rescued: 0, handover: "Stayed in place", summary: "Water and rations for six families. No one needed to move; local volunteer will report if water rises." }
    },
    {
      id: "MSN-2025-0120", state: "completed", stage: 3, day: "2026-10-29",
      type: "evacuation", priority: "high",
      people: 3, vulnerable: "1 elderly",
      area: "Dumri, Sarwa", landmark: "Dumri Ghat Road",
      lat: 26.9530, lng: 81.1540, distanceKm: 4.4, reportedMin: 560,
      note: "Elderly man and two relatives moved from a flooded ground floor.",
      completedLabel: "Today · 3 rescued", completedOn: "Today",
      times: ["08:15", "08:19", "08:52", "09:30"], rescued: 3, handover: "Community Hall",
      report: { ref: "FR-2026-0120", submitted: "Today, 09:41", outcome: "All rescued", rescued: 3, handover: "Community Hall", summary: "Three people moved by boat to Community Hall. Elderly man needed help on the steps; no injuries." }
    },
    // Tue
    {
      id: "MSN-2025-0118", state: "completed", stage: 3, day: "2026-10-27",
      type: "boat", priority: "critical",
      people: 4, vulnerable: "2 children",
      area: "Sarwa, Sarwa Block", landmark: "Sarwa Bazaar",
      lat: 26.9590, lng: 81.1630, distanceKm: 4.1, reportedMin: 3300,
      note: "Family of four on a shop roof. Moved by boat to Civic Sports Centre.",
      completedLabel: "Tue · 4 rescued", completedOn: "Tue 27 Oct",
      times: ["15:05", "15:09", "15:47", "16:35"], rescued: 4, handover: "Civic Sports Centre",
      report: { ref: "FR-2026-0118", submitted: "Tue 27 Oct, 17:02", outcome: "All rescued", rescued: 4, handover: "Civic Sports Centre", summary: "Family of four on the roof of a shop at Sarwa Bazaar. All moved by boat; children were cold but unhurt." }
    }
  ],


  // Flood extent (mock) — shown by "View flood map" on Home
  floodZones: [
    { name: "Ghaghra overflow · north", level: "Severe", points: [[26.975, 81.150], [26.968, 81.200], [26.958, 81.240], [26.948, 81.238], [26.952, 81.195], [26.958, 81.150]] },
    { name: "Low-lying wards · south-east", level: "Moderate", points: [[26.912, 81.215], [26.906, 81.252], [26.894, 81.250], [26.897, 81.218]] }
  ],

  // Verified hazards (mock) — shown on the Map screen
  hazards: [
    { id: "HZD-2026-0087", type: "Bridge damaged", icon: "warning", name: "Karkari bridge", note: "Water over the deck. Avoid.", lat: 26.9085, lng: 81.2245, min: 4 },
    { id: "HZD-2026-0089", type: "Flooded road", icon: "flood", name: "Gauzganj market road", note: "Knee-deep past the market. Use the north lane.", lat: 26.9295, lng: 81.1880, min: 21 },
    { id: "HZD-2026-0090", type: "Live wires", icon: "bolt", name: "Mahuaganj crossing", note: "Pole down near the school gate.", lat: 26.9420, lng: 81.2060, min: 35 }
  ],

  // Sorted nearest first. Map cards and Mission details show the first 3; the Shelters screen lists all.
  // stepFree: no stairs at entry. facilities: what's on site (Shelters screen details)
  shelters: [
    { id: "A", name: "Community Hall", lat: 26.9230, lng: 81.1890, km: 1.4, free: 24, cap: 80, access: "Step-free entry · accessible toilet", stepFree: true, updated: "6 min ago",
      facilities: ["Drinking water", "First aid", "Hot meals"], contact: "Meena Yadav", phone: "+91 94150 31120" },
    { id: "B", name: "Civic Sports Centre", lat: 26.9380, lng: 81.2050, km: 2.1, free: 8, cap: 120, access: "Ramp access · assistance desk", stepFree: true, updated: "12 min ago",
      facilities: ["Drinking water", "Medical team", "Hot meals", "Phone charging"], contact: "Arjun Mishra", phone: "+91 94150 31188" },
    { id: "C", name: "Riverside Relief Hub", lat: 26.9150, lng: 81.1750, km: 2.8, free: 0, cap: 60, access: "Stairs at entry", stepFree: false, updated: "3 min ago",
      facilities: ["Drinking water", "Dry rations"], contact: "Salim Khan", phone: "+91 94150 31207" },
    { id: "D", name: "Mahuaganj Primary School", lat: 26.9470, lng: 81.2160, km: 3.4, free: 40, cap: 150, access: "Step-free entry · ground floor only", stepFree: true, updated: "18 min ago",
      facilities: ["Drinking water", "First aid", "Dry rations"], contact: "Kavita Singh", phone: "+91 94150 31245" },
    { id: "E", name: "Sarwa Panchayat Bhawan", lat: 26.9580, lng: 81.1650, km: 4.6, free: 12, cap: 50, access: "Stairs at entry · ramp on request", stepFree: false, updated: "25 min ago",
      facilities: ["Drinking water", "Dry rations"], contact: "Ramesh Pal", phone: "+91 94150 31260" }
  ],

  // Inbox (Notifications screen). min = minutes ago; read state is kept in the browser per viewer.
  notifications: [
    { id: "N-118", kind: "command", icon: "campaign", title: "Command requests an access check", body: "Confirm the north-lane approach to Baitherkhana is passable before you enter. Reply to Anand Verma.", min: 3, priority: "high", ack: true, link: "mission-details.html?id=MSN-2025-0123", linkLabel: "Open mission" },
    { id: "N-117", kind: "hazard", icon: "warning", title: "New hazard: Karkari bridge damaged", body: "Water over the deck. Avoid the bridge; use the Haidergarh road.", min: 4, link: "map.html", linkLabel: "View on map" },
    { id: "N-116", kind: "mission", icon: "medical_services", title: "New alert: Medical help · 16 people", body: "Bansjari, Mahuaganj · 2.4 km away. Two people injured.", min: 5, priority: "critical", link: "mission-details.html?id=ALT-2025-0451", linkLabel: "View alert" },
    { id: "N-115", kind: "shelter", icon: "home", title: "Riverside Relief Hub is full", body: "Send evacuees to Community Hall (24 free) or Civic Sports Centre (8 free).", min: 9, read: true, link: "shelters.html", linkLabel: "See shelters" },
    { id: "N-114", kind: "command", icon: "campaign", title: "Boat team B reaches Sarwa by 15:10", body: "From Anand Verma. No action needed.", min: 12, read: true },
    { id: "N-110", kind: "report", icon: "description", title: "Field report due: Eldeco Disabled Society", body: "Mission MSN-2025-0119 finished yesterday. Submit the report today.", min: 240, read: true, link: "mission-details.html?id=MSN-2025-0119", linkLabel: "Open mission" },
    { id: "N-104", kind: "training", icon: "school", title: "Continue Introduction to flood safety", body: "You're 25% through. Pick it up when you're off duty.", min: 1500, read: true, link: "lesson.html?id=l1", linkLabel: "Resume lesson" }
  ],

  // ----- Training (Sprint 5). Progress is kept in the browser; `seed` is where this responder starts -----
  // Lessons: a few short sections, then a short check. Every lesson is different (the PDF repeated one card)
  training: {
    modules: [
      { id: "m1", title: "Flood basics", lessons: ["l1", "l2", "l3"] },
      { id: "m2", title: "Rescue skills", lessons: ["l4", "l5", "l6"] }
    ],
    lessons: {
      l1: { title: "Introduction to flood safety", icon: "flood", min: 30, summary: "How floods behave and the hazards that catch responders out.",
        sections: [
          { title: "How flood water behaves", body: "Water rises faster than it looks, and moving water is far stronger than it seems.", points: ["15 cm of moving water can knock an adult over", "60 cm can float a car", "Water levels can rise after the rain has stopped, from upstream"] },
          { title: "Hidden hazards", body: "What you can't see is what hurts you. Treat all flood water as unsafe.", points: ["Open drains and manholes under the surface", "Live wires and fallen poles", "Sewage and chemicals: cover cuts, wash hands"] },
          { title: "Following warnings", body: "Warnings come from the district authority and command. Act on the newest one.", points: ["Check the time on every warning", "Pass warnings on word for word", "If two warnings disagree, ask command"] },
          { title: "Working as a team", body: "Nobody enters water alone. Agree roles before you move.", points: ["Buddy system at all times", "One person keeps contact with command", "Agree a signal to stop and pull back"] }
        ],
        quiz: [
          { q: "How much moving water can knock an adult over?", a: ["15 cm", "60 cm", "1 metre"], ok: 0 },
          { q: "Two warnings disagree. What do you do?", a: ["Follow the stricter one and carry on", "Ask command which is current", "Follow the first one you got"], ok: 1 },
          { q: "Who keeps contact with command?", a: ["Everyone, when they can", "One named person", "The person nearest the boat"], ok: 1 }
        ] },
      l2: { title: "Your go-bag", icon: "backpack", min: 20, summary: "What to carry so you can work for 12 hours without resupply.",
        sections: [
          { title: "Water, food and power", body: "Plan for a long shift with no shops open.", points: ["2 litres of water and purification tablets", "Energy food that needs no cooking", "Charged power bank and cable"] },
          { title: "Safety kit", body: "Kit that keeps you and the people you help safe.", points: ["Life jacket and whistle", "Head torch with spare batteries", "Gloves and waterproof boots"] },
          { title: "Documents", body: "Keep them dry in a sealed bag.", points: ["Responder ID card", "Emergency contact list on paper", "Copy of your unit's SOPs"] }
        ],
        quiz: [
          { q: "How much water should your go-bag hold?", a: ["500 ml", "2 litres", "5 litres"], ok: 1 },
          { q: "Why carry contacts on paper?", a: ["Phones can die or get wet", "It's faster than a phone", "Command asks for it"], ok: 0 }
        ] },
      l3: { title: "Reading flood warnings", icon: "campaign", min: 15, summary: "Warning levels, what each one asks of you, and where they come from.",
        sections: [
          { title: "Warning levels", body: "Most districts use three levels.", points: ["Yellow: be aware, check kit", "Orange: be ready to deploy", "Red: deploy and act now"] },
          { title: "Trusted sources", body: "Only act on warnings from official channels.", points: ["District authority and IMD", "Your command in Safe Sphere", "Not forwarded social media messages"] }
        ],
        quiz: [
          { q: "An orange warning means…", a: ["Be aware", "Be ready to deploy", "Deploy now"], ok: 1 },
          { q: "A forwarded message says a dam has burst. You…", a: ["Act on it straight away", "Check with command first", "Ignore it"], ok: 1 }
        ] },
      l4: { title: "Water rescue: reach, throw, row, go", icon: "pool", min: 25, required: "15 Nov", summary: "The safest rescue first, entering the water last.",
        sections: [
          { title: "Reach", body: "Stay on land and reach with a pole, branch or rope.", points: ["Lie flat to lower your centre of gravity", "Never let the person pull you in"] },
          { title: "Throw", body: "Throw something that floats with a rope attached.", points: ["Aim beyond the person and pull it to them", "Tell them to hold it to their chest"] },
          { title: "Row, then go", body: "Use a boat if you have one. Swim only if trained, and never alone.", points: ["Approach from downstream", "Go in only with a life jacket and a line"] }
        ],
        quiz: [
          { q: "What's the first thing to try?", a: ["Swim to them", "Reach from land", "Wait for a boat"], ok: 1 },
          { q: "When throwing a float, aim…", a: ["At their head", "Beyond them, then pull it in", "Short, so they swim to it"], ok: 1 }
        ] },
      l5: { title: "Moving people with mobility needs", icon: "accessible", min: 20, summary: "Evacuating people who use wheelchairs, are elderly or can't walk far.",
        sections: [
          { title: "Ask first", body: "People know their own needs best.", points: ["Ask how they usually move and what hurts", "Bring their aids: wheelchair, medicines, glasses"] },
          { title: "Choosing a shelter", body: "Check access before you set off.", points: ["Step-free entry and an accessible toilet", "Use the Shelters screen's Step-free filter"] }
        ],
        quiz: [
          { q: "Before moving someone, you…", a: ["Lift them straight away", "Ask how they usually move", "Wait for a medic"], ok: 1 },
          { q: "Which shelter suits a wheelchair user?", a: ["Any with space", "One with step-free entry", "The nearest one"], ok: 1 }
        ] },
      l6: { title: "First aid for cold and wet", icon: "medical_services", min: 20, summary: "Spotting and treating hypothermia in flood rescues.",
        sections: [
          { title: "Spot it", body: "Hypothermia creeps up, even in warm months.", points: ["Shivering, confusion, slurred speech", "Children and elderly people cool fastest"] },
          { title: "Treat it", body: "Warm slowly and get help.", points: ["Remove wet clothes, wrap in dry layers", "Warm sweet drinks if they're alert", "Call the medical team if confused or drowsy"] }
        ],
        quiz: [
          { q: "Who cools fastest?", a: ["Adults", "Children and elderly people", "Everyone the same"], ok: 1 },
          { q: "Someone is drowsy and confused. You…", a: ["Give a hot drink", "Call the medical team", "Let them sleep"], ok: 1 }
        ] }
    },
    // Where this responder starts: 1 of 4 sections of l1 done (the notification's "25%"); l3 completed earlier
    seed: { l1: { done: [0] }, l3: { done: [0, 1], score: 2, completedOn: "21 Oct" } },
    drills: [
      { id: "d1", title: "Virtual evacuation drill", icon: "view_in_ar", min: 15, solo: true, summary: "Lead a group of 12 out of a flooding street, with three decisions to make." },
      { id: "d2", title: "Night boat rescue", icon: "directions_boat", min: 90, team: "Boat team B", when: "Sat 1 Nov, 18:00", where: "Dumri Ghat", summary: "Low-light boat handling and casualty transfer with your team." },
      { id: "d3", title: "Shelter handover drill", icon: "home", min: 60, team: "Barabanki responders", when: "Tue 4 Nov, 10:00", where: "Community Hall", summary: "Practise headcounts, needs lists and handover to shelter staff." }
    ],
    // Virtual evacuation drill: decision points with feedback on every choice (no score, a debrief)
    scenario: {
      briefing: "You lead a responder team in a riverside street. Water is rising near the only access road. Twelve people are waiting for you, including two wheelchair users and a baby.",
      steps: [
        { q: "What do you do first?", options: [
          { t: "Confirm conditions with command", d: "Ask about access, capacity and the group's needs before moving.", best: true, why: "You get the current road status and a shelter that fits before anyone moves." },
          { t: "Take the shortest road you can see", d: "Set off without checking access.", why: "The shortest road may already be cut off; you could strand the group halfway." },
          { t: "Start moving everyone straight away", d: "Act before there's a shared plan.", why: "Speed matters, but without a plan the wheelchair users and the baby may be left behind." } ] },
        { q: "The main road ahead has knee-deep, moving water.", options: [
          { t: "Walk through holding a rope", d: "Cross together, slowly.", why: "Knee-deep moving water can knock adults over, and wheelchairs can't cross it." },
          { t: "Turn back and use the north lane", d: "After command confirms it's passable.", best: true, why: "A confirmed, longer route is safer than any crossing of moving water." },
          { t: "Wait for a boat", d: "Hold the group on high ground.", why: "Reasonable if no route is open, but command says the north lane is passable: waiting loses time." } ] },
        { q: "You reach Community Hall. It has 24 spaces for your 12 people.", options: [
          { t: "Hand over with a headcount and needs list", d: "Names, medicines, mobility aids, the baby's needs.", best: true, why: "Shelter staff know who arrived and what they need; nobody gets lost." },
          { t: "Leave them with volunteers and go", d: "Get back to the next alert faster.", why: "Without a handover, needs like medicines and the baby's feeds can be missed." },
          { t: "Stay until everyone is settled", d: "Make sure they're comfortable first.", why: "Kind, but you're needed elsewhere; a proper handover does the same job faster." } ] }
      ]
    }
  },

  // ----- Mission SOPs (Sprint 5): checklists you can tick on a mission -----
  sops: [
    { id: "flood", title: "Flood safety basics", icon: "flood", version: "v2.1", approved: "NDRF Barabanki", updated: "12 Oct 2026",
      groups: [
        { title: "Before deployment", items: ["Confirm your mission, team roles and command contact", "Read the latest warnings for your area", "Check kit: life jacket, torch, radio, charged phone"] },
        { title: "At the scene", items: ["Stop and look before approaching: water depth, current, wires", "Confirm the route with command; don't assume a road is passable", "Ask about people with medical or mobility needs"] },
        { title: "Handover and reporting", items: ["Hand over with a headcount and needs list", "Tell command where everyone went", "Write the field report the same day"] } ] },
    { id: "evac", title: "Evacuating a building", icon: "directions_run", version: "v1.4", approved: "NDRF Barabanki", updated: "3 Oct 2026",
      groups: [
        { title: "Before entering", items: ["Check the structure for cracks and leaning walls", "Turn off power at the main switch if it's safe", "Agree an exit route and a meeting point"] },
        { title: "Inside", items: ["Search room by room, top floor last if water is rising", "Mark searched rooms on the door", "Move people with mobility needs first, with their aids"] },
        { title: "After", items: ["Count everyone at the meeting point", "Report anyone missing to command at once", "Record the building as cleared"] } ] },
    { id: "boat", title: "Boat rescue", icon: "directions_boat", version: "v2.0", approved: "NDRF Barabanki", updated: "28 Sep 2026",
      groups: [
        { title: "Before launch", items: ["Everyone wears a life jacket, fastened", "Check fuel, paddles, rope and throw bag", "Brief the crew: roles, signals, capacity"] },
        { title: "On the water", items: ["Approach from downstream", "Watch for submerged walls, wires and debris", "Never exceed the boat's capacity"] },
        { title: "Landing", items: ["Land at a confirmed safe point", "Hand people to shelter or medical staff", "Log trips and numbers for the report"] } ] },
    { id: "aid", title: "First aid on scene", icon: "medical_services", version: "v1.2", approved: "NDRF medical cell", updated: "20 Sep 2026",
      groups: [
        { title: "Check", items: ["Make the area safe before helping", "Check breathing and bleeding first", "Ask for the medical team early, not late"] },
        { title: "Treat", items: ["Stop bleeding with firm pressure", "Keep people warm and dry", "Don't give food or drink to anyone drowsy"] },
        { title: "Hand over", items: ["Tell medics what happened and what you did", "Note times of any treatment", "Add it to the field report"] } ] }
  ]
};
