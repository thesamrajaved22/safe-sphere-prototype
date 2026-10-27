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
    location: { lat: 26.9268, lng: 81.1952, accuracy: 8 }
  },

  command: { name: "Barabanki Command", officer: "Anand Verma", phone: "+91 52482 22010" },

  today: {
    alerts: 12, accepted: 6, rescued: 5,
    responseMin: 17, responseDeltaMin: -3,
    zones: 4, fieldTime: "2 h 10 m", streakDays: 3,
    updated: "Updated 1 min ago"
  },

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
      id: "MSN-2025-0123", state: "active", stage: 1,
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
      id: "MSN-2025-0119", state: "completed", stage: 3,
      type: "evacuation", priority: "critical",
      people: 10, vulnerable: "7 disabled",
      area: "Church Street, Bihara", landmark: "Eldeco Disabled Society",
      lat: 26.9390, lng: 81.1700, distanceKm: 2.0, reportedMin: 1440,
      note: "Seven disabled people and others rescued from the roof. Handed over to Community Hall.",
      completedLabel: "Yesterday · 10 rescued"
    },
    {
      id: "MSN-2025-0117", state: "completed", stage: 3,
      type: "boat", priority: "high",
      people: 8, vulnerable: "",
      area: "Dumri, Sarwa", landmark: "Dumri Ghat",
      lat: 26.9550, lng: 81.1500, distanceKm: 4.8, reportedMin: 2880,
      note: "Family of eight moved to Civic Sports Centre.",
      completedLabel: "23 Oct · 8 rescued"
    }
  ],

  shelters: [
    { id: "A", name: "Community Hall", lat: 26.9230, lng: 81.1890, km: 1.4, free: 24, cap: 80, access: "Step-free entry · accessible toilet", updated: "6 min ago" },
    { id: "B", name: "Civic Sports Centre", lat: 26.9380, lng: 81.2050, km: 2.1, free: 8, cap: 120, access: "Ramp access · assistance desk", updated: "12 min ago" },
    { id: "C", name: "Riverside Relief Hub", lat: 26.9150, lng: 81.1750, km: 2.8, free: 0, cap: 60, access: "Stairs at entry", updated: "3 min ago" }
  ]
};
