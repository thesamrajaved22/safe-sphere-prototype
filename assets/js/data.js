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
    { id: "N-104", kind: "training", icon: "school", title: "Continue Flood safety basics", body: "You're 25% through. Pick it up when you're off duty.", min: 1500, read: true, link: "coming-soon.html?s=training", linkLabel: "Resume lesson" }
  ]
};
