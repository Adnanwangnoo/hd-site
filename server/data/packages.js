// server/data/packages.js
const packages = [

  // ── KASHMIR ──────────────────────────────────────────────────────────────

  {
    id: 1,
    badge: "Popular",
    emoji: "🛶",
    gradient: "linear-gradient(135deg, #0f4c75 0%, #1b6ca8 50%, #1e88e5 100%)",
    days: 5,
    nights: 4,
    location: "Kashmir",
    title: "Kashmir Delight",
    description: "Srinagar • Pahalgam • Gulmarg — Shikara rides on Dal Lake, Mughal Gardens, Aru Valley & Gondola cable car.",
    features: ["🏨 Hotels", "🍽 Breakfast & Dinner", "🚗 AC Transfers", "🚠 Gondola Ride"],
    category: "kashmir",
    featured: false,
    itinerary: [
      { day: 1, title: "Srinagar → Pahalgam", desc: "Arrive and drive to Pahalgam (Valley of Shepherds) through saffron fields & apple orchards." },
      { day: 2, title: "Pahalgam — Aru & Chandanwari", desc: "Tour Aru Valley & Chandanwari by local cab. Pony ride at leisure. Dinner & overnight at hotel." },
      { day: 3, title: "Pahalgam → Srinagar", desc: "Drive back to Srinagar. Nishat & Cheshmi Shahi Mughal Gardens, Shankaracharya Temple & Shikara ride on Dal Lake." },
      { day: 4, title: "Gulmarg — Cable Car Ride", desc: "Day trip to Gulmarg. Experience the Gondola ride. Snow activities (Jan–Mar). Apple orchards en route." },
      { day: 5, title: "Srinagar Departure", desc: "After breakfast, transfer to Srinagar Airport. Journey ends with sweet memories." }
    ]
  },
  {
    id: 2,
    badge: "Best Seller",
    emoji: "🌿",
    gradient: "linear-gradient(135deg, #1a5c3a 0%, #2e7d55 50%, #43a871 100%)",
    days: 6,
    nights: 5,
    location: "Kashmir",
    title: "Kashmir Experience",
    description: "Srinagar • Sonamarg • Pahalgam • Gulmarg — Thajiwas Glacier, Lidder Valley & Gondola, covering all the classics.",
    features: ["🏨 Hotels", "🍽 Breakfast & Dinner", "🚗 AC Transfers", "🏔 Glacier Trek"],
    category: "kashmir",
    featured: true,
    itinerary: [
      { day: 1, title: "Srinagar Arrival", desc: "Shikara ride on Dal Lake, floating market, Tulip Garden, Nishat & Shalimar Gardens." },
      { day: 2, title: "Srinagar → Sonamarg", desc: "Day trip to Sonamarg in Sindh Valley. Thajiwas Glacier trek by pony (3 km). Sledge ride on snow (till April)." },
      { day: 3, title: "Srinagar → Pahalgam", desc: "Drive through Pampore saffron fields, Avantipur Ruins & Apple Valley to Pahalgam." },
      { day: 4, title: "Pahalgam — Chandanwari & Aru", desc: "Sightseeing to Chandanwari for Lidder Valley views and Aru Valley by local vehicle." },
      { day: 5, title: "Pahalgam → Gulmarg", desc: "Drive to Gulmarg (158 km). Gondola ride, snow skiing, snow biking or cable car at leisure." },
      { day: 6, title: "Gulmarg → Srinagar Departure", desc: "After breakfast, drive to Srinagar Airport. Journey ends with sweet memories." }
    ]
  },
  {
    id: 3,
    badge: "Premium",
    emoji: "🏔️",
    gradient: "linear-gradient(135deg, #1c3d5a 0%, #2b5f8a 50%, #3a85bd 100%)",
    days: 7,
    nights: 6,
    location: "Kashmir",
    title: "Kashmir Beyond",
    description: "Srinagar • Sonamarg • Pahalgam • Gulmarg (2 nights) — an extended journey with an extra day at the Meadow of Flowers.",
    features: ["🏨 Hotels", "🍽 Breakfast & Dinner", "🚗 AC Transfers", "🚠 Cable Car"],
    category: "kashmir",
    featured: false,
    itinerary: [
      { day: 1, title: "Srinagar Arrival", desc: "Shikara ride on Dal Lake, floating market, Tulip Garden, Nishat & Shalimar Gardens." },
      { day: 2, title: "Srinagar → Sonamarg", desc: "Day excursion to Sonamarg. Thajiwas Glacier trek by pony. Sledge ride on snow (till April)." },
      { day: 3, title: "Srinagar → Pahalgam", desc: "Drive via Pampore saffron fields, Avantipur Ruins & Apple Valley. Check in at Pahalgam." },
      { day: 4, title: "Pahalgam — Chandanwari & Aru", desc: "Sightseeing to Chandanwari & Aru Valley by local vehicle. Evening at leisure." },
      { day: 5, title: "Pahalgam → Gulmarg", desc: "Drive to Gulmarg. Gondola ride, snow skiing, snow biking or cable car activities." },
      { day: 6, title: "Gulmarg — Cable Car Day", desc: "Full day at Gulmarg — cable car to Apharwat, pony rides & local activities at leisure." },
      { day: 7, title: "Gulmarg → Srinagar Departure", desc: "After breakfast, drive to Srinagar Airport. Journey ends with sweet memories." }
    ]
  },
  {
    id: 4,
    badge: "Complete",
    emoji: "🌸",
    gradient: "linear-gradient(135deg, #3d1a5c 0%, #6a2fa0 50%, #9c5dd4 100%)",
    days: 8,
    nights: 7,
    location: "Kashmir",
    title: "Taste of Kashmir",
    description: "Srinagar • Sonamarg • Doodhpathri • Pahalgam • Gulmarg — includes the rare Doodhpathri alpine valley.",
    features: ["🏨 Hotels", "🍽 Breakfast & Dinner", "🚗 AC Transfers", "🌾 Valley Trek"],
    category: "kashmir",
    featured: false,
    itinerary: [
      { day: 1, title: "Srinagar Arrival", desc: "Shikara ride on Dal Lake, floating market, Tulip Garden, Nishat & Shalimar Gardens." },
      { day: 2, title: "Srinagar → Sonamarg", desc: "Day excursion to Sonamarg. Thajiwas Glacier trek by pony. Sledge ride on snow (till April)." },
      { day: 3, title: "Srinagar → Doodhpathri", desc: "Day trip to Doodhpathri Valley (2,730 m) in the Pir Panjal Range. Wild flowers, pine & deodar forests. Pony trek through alpine meadows." },
      { day: 4, title: "Srinagar → Pahalgam", desc: "Drive via Avantipur Ruins, Pampore saffron fields, Bat Factory & Apple Valley." },
      { day: 5, title: "Pahalgam — Chandanwari & Aru", desc: "Sightseeing to Chandanwari for Lidder Valley views and Aru Valley by local vehicle." },
      { day: 6, title: "Pahalgam → Gulmarg", desc: "Drive to Gulmarg. Gondola ride, snow skiing, snow biking or cable car activities." },
      { day: 7, title: "Gulmarg — Cable Car Day", desc: "Cable car to Apharwat Mountain, snow bike ride, skiing at leisure." },
      { day: 8, title: "Gulmarg → Srinagar Departure", desc: "After breakfast, drive to Srinagar Airport. Journey ends with sweet memories." }
    ]
  },
  {
    id: 5,
    badge: "Spiritual",
    emoji: "🛕",
    gradient: "linear-gradient(135deg, #7b3800 0%, #b35900 50%, #e07b2a 100%)",
    days: 10,
    nights: 9,
    location: "Jammu & Kashmir",
    title: "Katra Kashmir Delight",
    description: "Jammu • Katra (Mata Vaishno Devi) • Srinagar • Sonamarg • Pahalgam • Gulmarg — pilgrimage meets paradise.",
    features: ["🏨 Hotels", "🍽 Breakfast & Dinner", "🚗 AC Transfers", "⛩ Vaishno Devi Trek"],
    category: "kashmir",
    featured: false,
    itinerary: [
      { day: 1, title: "Jammu → Katra", desc: "Arrive at Jammu, transfer to Katra. Check in at hotel." },
      { day: 2, title: "Katra — Mata Vaishno Devi Darshan", desc: "Trek 3–4 hrs to pay homage at Mata Vaishno Devi shrine. Return to hotel." },
      { day: 3, title: "Katra → Jammu → Srinagar", desc: "Drive to Jammu, fly to Srinagar. Evening Shikara ride on Dal Lake." },
      { day: 4, title: "Srinagar → Sonamarg", desc: "Full day excursion to Sonamarg. Thajiwas Glacier, sledge ride on snow." },
      { day: 5, title: "Srinagar — Mughal Gardens & Lal Chowk", desc: "Mughal Gardens (Nishat & Shalimar), Shankaracharya Temple & Lal Chowk shopping." },
      { day: 6, title: "Srinagar → Pahalgam", desc: "Shikara ride, then drive to Pahalgam via Awantipura ruins & Lidder River." },
      { day: 7, title: "Pahalgam — Local Sightseeing", desc: "Trip to Aru or Chandanwari Valley by local sumo jeep or ponies." },
      { day: 8, title: "Pahalgam → Gulmarg", desc: "Drive to Gulmarg (155 km). Gondola cable car, ski slopes, world's highest golf course." },
      { day: 9, title: "Gulmarg — Free Day", desc: "Cable car to Affarwat Mountain, snow bike ride, skiing at leisure." },
      { day: 10, title: "Gulmarg → Srinagar Departure", desc: "After breakfast, drive to Srinagar Airport for onward flight." }
    ]
  },

  // ── GUREZ VALLEY ─────────────────────────────────────────────────────────

  {
    id: 6,
    badge: "Off-Beat",
    emoji: "🌄",
    gradient: "linear-gradient(135deg, #1b4332 0%, #2d6a4f 50%, #52b788 100%)",
    days: 8,
    nights: 7,
    location: "Kashmir — Gurez Valley",
    title: "Kashmir Gurez Valley Tour",
    description: "Srinagar • Pahalgam • Gulmarg • Gurez • Tulail Valley — explore the pristine, rarely-visited Gurez Valley & Kishanganga River.",
    features: ["🏨 Hotels", "🍽 Breakfast & Dinner", "🚗 AC Transfers", "🏔 Razdan Pass"],
    category: "kashmir",
    featured: false,
    itinerary: [
      { day: 1, title: "Arrival in Srinagar (9 May)", desc: "Arrive at Srinagar Airport. Mughal Gardens sightseeing & Shikara ride on Dal Lake. Dinner & overnight." },
      { day: 2, title: "Srinagar → Pahalgam", desc: "Drive ~95 km via apple orchards, Pampore saffron fields & Awantipora Ruins. Check in & leisure." },
      { day: 3, title: "Pahalgam Sightseeing", desc: "Aru Valley, Betaab Valley & Chandanwari by union cab. Optional pony rides, nature walks & photography." },
      { day: 4, title: "Pahalgam → Gulmarg", desc: "Drive ~140 km. Gondola Cable Car Ride Phase 1 (subject to availability). Overnight at Gulmarg." },
      { day: 5, title: "Gulmarg → Gurez Valley", desc: "Drive 160–180 km via Bandipora. Scenic mountain drive crossing Razdan Pass (weather permitting). Arrive & check in." },
      { day: 6, title: "Gurez & Tulail Valley", desc: "Explore scenic Gurez Valley. Excursion to Tulail Valley. Views of Kishanganga River. Village walks, photography & cultural interaction." },
      { day: 7, title: "Gurez → Srinagar", desc: "Drive back to Srinagar. Afternoon leisure and shopping time. Overnight in Srinagar." },
      { day: 8, title: "Departure from Srinagar (16 May)", desc: "Breakfast, transfer to Srinagar Airport. Depart with memorable experiences." }
    ]
  },

  // ── LADAKH ───────────────────────────────────────────────────────────────

  {
    id: 7,
    badge: "Starter",
    emoji: "🏯",
    gradient: "linear-gradient(135deg, #3d2b00 0%, #7a5500 50%, #c28a00 100%)",
    days: 4,
    nights: 3,
    location: "Ladakh",
    title: "Rendezvous Ladakh",
    description: "Leh • Sham Valley • Pangong Lake — acclimatize, explore monasteries, Sangam viewpoint & the iconic Pangong Tso.",
    features: ["🏨 Hotels", "🍽 Meals", "🚗 AC Transfers", "🎪 Cultural Show"],
    category: "ladakh",
    featured: false,
    itinerary: [
      { day: 1, title: "Arrive Leh", desc: "Rest & acclimatize. Drive to Thiksey for Ladakhi cuisine, then Chuchot for traditional polo match & cultural show. Visit Shanti Stupa, Leh Palace & Market." },
      { day: 2, title: "Leh — Sham Valley", desc: "Excursion to Likir, Alchi Monastery, Sangam (Zanskar–Indus confluence), Magnetic Hill & Pathar Sahib Gurudwara." },
      { day: 3, title: "Leh → Pangong Lake (via Chang La)", desc: "Early breakfast, drive to Pangong Lake (14,500 ft) via Chang La Pass (17,350 ft). Marvel at the color-changing lake." },
      { day: 4, title: "Leh Airport Departure", desc: "Early morning transfer to Leh Airport. Your memorable journey comes to an end." }
    ]
  },
  {
    id: 8,
    badge: "Popular",
    emoji: "🐪",
    gradient: "linear-gradient(135deg, #004d40 0%, #00695c 50%, #26a69a 100%)",
    days: 5,
    nights: 4,
    location: "Ladakh",
    title: "Valley of Flowers — Nubra",
    description: "Leh • Khardung La • Nubra Valley • Pangong — double-humped camel safari and the world's highest motorable road.",
    features: ["🏨 Hotels/Camps", "🍽 Meals", "🚗 AC Transfers", "🐫 Camel Safari"],
    category: "ladakh",
    featured: true,
    itinerary: [
      { day: 1, title: "Arrive Leh", desc: "Rest & acclimatize. Evening visit Shanti Stupa, Leh Palace & Leh Market." },
      { day: 2, title: "Leh → Nubra Valley (via Khardung La)", desc: "Drive via Khardung La (18,380 ft) — world's highest motorable road. Camel safari at Sand Dunes between Deskit & Hunder Village (double-humped camels)." },
      { day: 3, title: "Nubra → Pangong Lake (via Shyok River Road)", desc: "Scenic 6–7 hr drive to Pangong Lake (14,500 ft). Sunset over the colour-changing lake." },
      { day: 4, title: "Pangong → Leh (via Chang La)", desc: "Sunrise on the lake. Drive back via Chang La Pass, visit Thiksey Monastery & Shey Palace en route." },
      { day: 5, title: "Leh Airport Departure", desc: "Early morning transfer to Leh Airport. Journey ends." }
    ]
  },
  {
    id: 9,
    badge: "Value",
    emoji: "🌅",
    gradient: "linear-gradient(135deg, #2c1654 0%, #5a2d82 50%, #9c6dba 100%)",
    days: 5,
    nights: 4,
    location: "Ladakh",
    title: "Juley Ladakh",
    description: "Leh • Sham Valley • Khardung La • Pangong — polo match, monasteries & the classic high-altitude lake, all in 5 days.",
    features: ["🏨 Hotels", "🍽 Meals", "🚗 AC Transfers", "🏔 Khardung La Pass"],
    category: "ladakh",
    featured: false,
    itinerary: [
      { day: 1, title: "Leh Airport → Sham Valley", desc: "Arrive and drive through Indus River villages to Sham Valley. Rest & acclimatize." },
      { day: 2, title: "Sham → Leh", desc: "Drive back via Alchi Monastery, Sangam, Pathar Sahib, Magnetic Hill & Hall of Fame. Visit Shanti Stupa & Leh Market." },
      { day: 3, title: "Leh → Pangong Lake", desc: "Early breakfast, drive to Pangong Lake (14,500 ft) via Chang La Pass (17,350 ft). Return to Leh by evening." },
      { day: 4, title: "Leh → Khardung La (& Polo Match)", desc: "Excursion to Khardung La (18,380 ft). Visit Thiksey for Ladakhi cuisine, then Chuchot for traditional polo match & cultural show." },
      { day: 5, title: "Leh Airport Departure", desc: "Early morning transfer to Leh Airport. Journey ends." }
    ]
  },
  {
    id: 10,
    badge: "Best Seller",
    emoji: "🏕️",
    gradient: "linear-gradient(135deg, #1a3a2a 0%, #2e6b4f 50%, #4aaa7e 100%)",
    days: 6,
    nights: 5,
    location: "Ladakh",
    title: "Wonders of Ladakh",
    description: "Leh • Sham Valley • Nubra • Pangong — the complete Ladakh loop covering camel safari, Khardung La & the iconic lake.",
    features: ["🏨 Hotels/Camps", "🍽 Meals", "🚗 AC Transfers", "🐫 Camel Safari"],
    category: "ladakh",
    featured: false,
    itinerary: [
      { day: 1, title: "Leh Airport → Sham Valley", desc: "Drive through Indus River villages. Rest & acclimatize in Sham." },
      { day: 2, title: "Sham → Leh", desc: "Stops at Alchi, Sangam, Pathar Sahib, Magnetic Hill & Hall of Fame. Shanti Stupa & Leh Market." },
      { day: 3, title: "Leh → Nubra Valley", desc: "Drive via Khardung La (18,380 ft). Camel safari at Sand Dunes, Deskit & Hundur." },
      { day: 4, title: "Nubra → Pangong Lake (via Shyok River)", desc: "Scenic 6–7 hr drive to Pangong (14,500 ft). Sunset by the lake." },
      { day: 5, title: "Pangong → Leh", desc: "Sunrise on the lake. Drive back via Chang La, Thiksey Monastery & Shey Palace." },
      { day: 6, title: "Leh Airport Departure", desc: "Early transfer to Leh Airport. Journey concludes." }
    ]
  },
  {
    id: 11,
    badge: "Adventure",
    emoji: "🗺️",
    gradient: "linear-gradient(135deg, #1c3358 0%, #2c5282 50%, #4a7cba 100%)",
    days: 7,
    nights: 6,
    location: "Ladakh",
    title: "Ladakh Calling",
    description: "Leh • Sham • Nubra • Turtuk (Last Village of India) • Pangong — venture to Thang on the India-Pakistan border.",
    features: ["🏨 Hotels/Camps", "🍽 Meals", "🚗 AC Transfers", "🇮🇳 Border Village"],
    category: "ladakh",
    featured: false,
    itinerary: [
      { day: 1, title: "Leh Airport → Sham Valley", desc: "Drive through Indus River villages. Rest & acclimatize." },
      { day: 2, title: "Sham → Leh", desc: "Stops at Alchi, Sangam, Pathar Sahib, Magnetic Hill & Hall of Fame." },
      { day: 3, title: "Leh → Nubra Valley", desc: "Via Khardung La (18,380 ft). Camel safari at Sand Dunes, Deskit & Hundur." },
      { day: 4, title: "Nubra — Turtuk & Thang (Border Village)", desc: "Drive to Thang (last village of India, India-Pakistan border, captured in 1971 war). Enroute visit Turtuk & Tyakshi." },
      { day: 5, title: "Nubra → Pangong Lake (via Shyok River)", desc: "Scenic 6–7 hr drive to Pangong (14,500 ft). Sunset by the lake." },
      { day: 6, title: "Pangong → Leh", desc: "Sunrise on the lake. Drive via Chang La, Thiksey Monastery & Shey Palace." },
      { day: 7, title: "Leh Airport Departure", desc: "Early transfer to Leh Airport. Journey concludes." }
    ]
  },
  {
    id: 12,
    badge: "Expedition",
    emoji: "🧭",
    gradient: "linear-gradient(135deg, #3d0000 0%, #7a0000 50%, #c20000 100%)",
    days: 7,
    nights: 6,
    location: "Ladakh",
    title: "Discover Zanskar",
    description: "Leh • Sham • Padum (Zanskar) • Lamayuru — cross high mountain passes to reach the remote Zanskar Valley.",
    features: ["🏨 Hotels/Guesthouses", "🍽 Meals", "🚗 Transfers", "🏔 High Passes"],
    category: "ladakh",
    featured: false,
    itinerary: [
      { day: 1, title: "Leh → Sham Valley", desc: "Drive through Indus River villages. Acclimatize. Overnight in Sham." },
      { day: 2, title: "Sham → Padum (via Sirsir La & Singey La)", desc: "Drive via Sirsir La (15,700 ft) & Singey La (16,590 ft). Visit Lingshed Monastery en route. Arrive Padum by evening." },
      { day: 3, title: "Padum — Zanskar Exploration", desc: "Explore Zangla Palace, Stongdey, Karsha & Sani Gompa. Overnight Padum." },
      { day: 4, title: "Padum → Sham", desc: "Drive back via Lingshed & Shingo La Pass. Overnight Sham." },
      { day: 5, title: "Sham → Leh", desc: "Drive via Alchi Monastery, Sangam, Pathar Sahib, Magnetic Hill & Hall of Fame." },
      { day: 6, title: "Leh — Palace, Stupa & Market", desc: "Visit Leh Palace, Shanti Stupa & Leh Market. Free afternoon for shopping." },
      { day: 7, title: "Leh Airport Departure", desc: "Early morning transfer to airport. Journey ends." }
    ]
  },
  {
    id: 13,
    badge: "Silk Road",
    emoji: "🌐",
    gradient: "linear-gradient(135deg, #2d1b00 0%, #6b4300 50%, #c27f00 100%)",
    days: 8,
    nights: 7,
    location: "Ladakh",
    title: "Silk Route",
    description: "Leh • Sham • Dha-Hanu • Nubra • Turtuk • Pangong — trace the ancient trade route and visit the Brokpa tribal villages.",
    features: ["🏨 Hotels/Camps", "🍽 Meals", "🚗 Transfers", "🏺 Tribal Villages"],
    category: "ladakh",
    featured: false,
    itinerary: [
      { day: 1, title: "Arrive Leh", desc: "Rest & acclimatize. Visit Shanti Stupa, Leh Palace & Leh Market." },
      { day: 2, title: "Leh — Sham Valley", desc: "Excursion to Alchi, Sangam, Magnetic Hill, Pathar Sahib & Hall of Fame." },
      { day: 3, title: "Leh → Dha-Hanu (Brokpa Villages)", desc: "Drive along the Indus to Dha-Hanu, home of the Brokpa tribe (Aryan descent). Cultural interaction." },
      { day: 4, title: "Dha-Hanu → Nubra Valley", desc: "Drive to Nubra via Khardung La. Camel safari at Sand Dunes." },
      { day: 5, title: "Nubra → Turtuk", desc: "Visit Turtuk — once part of Pakistan, captured in 1971 war. Explore apricot gardens & local culture." },
      { day: 6, title: "Nubra → Pangong Lake (via Shyok River)", desc: "Scenic 6–7 hr drive to Pangong (14,500 ft). Sunset on the lake." },
      { day: 7, title: "Pangong → Leh", desc: "Sunrise on the lake. Drive back via Chang La, Thiksey Monastery & Shey Palace." },
      { day: 8, title: "Leh Airport Departure", desc: "Early morning transfer to Leh Airport. Journey ends." }
    ]
  },
  {
    id: 14,
    badge: "Epic",
    emoji: "🌋",
    gradient: "linear-gradient(135deg, #1a0a2e 0%, #3d1a6e 50%, #7b3fce 100%)",
    days: 8,
    nights: 7,
    location: "Ladakh",
    title: "Roof Top Drive",
    description: "Leh • Sham • Nubra • Turtuk • Pangong • Tsomoriri — the ultimate Ladakh road trip including the remote Tsomoriri Lake.",
    features: ["🏨 Hotels/Camps", "🍽 Meals", "🚗 Transfers", "🏞 Tsomoriri Lake"],
    category: "ladakh",
    featured: false,
    itinerary: [
      { day: 1, title: "Arrive Leh", desc: "Rest & acclimatize. Shanti Stupa, Leh Palace & Market." },
      { day: 2, title: "Leh — Sham Valley", desc: "Alchi, Sangam, Magnetic Hill, Pathar Sahib & Hall of Fame." },
      { day: 3, title: "Leh → Nubra Valley (via Khardung La)", desc: "World's highest motorable road. Camel safari at Sand Dunes." },
      { day: 4, title: "Nubra → Turtuk", desc: "Visit apricot gardens & culture of Turtuk, India's last village on the Pakistan border." },
      { day: 5, title: "Nubra → Pangong Lake", desc: "Drive via Shyok River. Sunset over the colour-changing Pangong Tso." },
      { day: 6, title: "Pangong → Tsomoriri Lake", desc: "Drive to Tsomoriri (4,522 m) via Mahe Bridge & Sumdo — a pristine high-altitude wetland reserve." },
      { day: 7, title: "Tsomoriri → Leh", desc: "Drive back to Leh via the Rupshu plateau. Overnight in Leh." },
      { day: 8, title: "Leh Airport Departure", desc: "Early morning transfer to Leh Airport." }
    ]
  },
  {
    id: 15,
    badge: "Overland",
    emoji: "🛣️",
    gradient: "linear-gradient(135deg, #0d3b25 0%, #1a6b44 50%, #2aa067 100%)",
    days: 9,
    nights: 8,
    location: "Ladakh — Srinagar to Leh",
    title: "Himalayan Caravan",
    description: "Srinagar • Kargil • Sham • Nubra • Turtuk • Pangong — the classic overland drive from Kashmir Valley into Ladakh.",
    features: ["🏨 Hotels/Camps", "🍽 Meals", "🚗 Overland Drive", "🏔 Zoji La Pass"],
    category: "ladakh",
    featured: false,
    itinerary: [
      { day: 1, title: "Arrive Srinagar", desc: "Shikara ride, Dal Lake, Nishat & Shalimar Gardens. Overnight Srinagar." },
      { day: 2, title: "Srinagar → Kargil (via Zoji La)", desc: "Drive via Zoji La Pass, Drass (second coldest inhabited place). Overnight Kargil." },
      { day: 3, title: "Kargil → Leh (via Sham Valley)", desc: "Drive through Lamayuru (Moon Landscape), Alchi Monastery & Magnetic Hill to Leh." },
      { day: 4, title: "Leh → Nubra Valley (via Khardung La)", desc: "Drive via Khardung La (18,380 ft). Camel safari at Sand Dunes." },
      { day: 5, title: "Nubra → Turtuk", desc: "Visit the last Indian village on the Pakistan border. Apricot gardens & local culture." },
      { day: 6, title: "Nubra → Pangong Lake", desc: "Drive via Shyok River. Sunset over the colour-changing lake." },
      { day: 7, title: "Pangong — Sunrise & Leisure", desc: "Sunrise on Pangong Tso. Leisure time by the lake." },
      { day: 8, title: "Pangong → Leh", desc: "Drive via Chang La, Thiksey Monastery & Shey Palace." },
      { day: 9, title: "Leh Airport Departure", desc: "Early morning transfer to Leh Airport." }
    ]
  },
  {
    id: 16,
    badge: "Grand",
    emoji: "🦅",
    gradient: "linear-gradient(135deg, #002b4d 0%, #005080 50%, #0080c8 100%)",
    days: 9,
    nights: 8,
    location: "Ladakh",
    title: "Nomadic Journey",
    description: "Leh • Sham • Nubra • Turtuk • Pangong • Hanle • Tsomoriri — the full circuit including remote Hanle Observatory.",
    features: ["🏨 Hotels/Camps", "🍽 Meals", "🚗 Transfers", "🔭 Hanle Observatory"],
    category: "ladakh",
    featured: false,
    itinerary: [
      { day: 1, title: "Arrive Leh", desc: "Rest & acclimatize. Shanti Stupa, Leh Palace & Market." },
      { day: 2, title: "Leh — Sham Valley", desc: "Alchi, Sangam, Magnetic Hill & Pathar Sahib." },
      { day: 3, title: "Leh → Nubra Valley", desc: "Via Khardung La. Camel safari at Sand Dunes." },
      { day: 4, title: "Nubra → Turtuk", desc: "Visit Turtuk & Tyakshi. Apricot gardens & culture." },
      { day: 5, title: "Nubra → Pangong Lake", desc: "Via Shyok River. Sunset on the lake." },
      { day: 6, title: "Pangong → Hanle", desc: "Drive to Hanle (4,500 m) — home to one of the world's highest observatories." },
      { day: 7, title: "Hanle → Tsomoriri Lake", desc: "Drive to Tsomoriri via Rupshu plateau. Pristine high-altitude wetland." },
      { day: 8, title: "Tsomoriri → Leh", desc: "Drive back to Leh via Mahe Bridge." },
      { day: 9, title: "Leh Airport Departure", desc: "Early morning transfer to Leh Airport." }
    ]
  }
];

module.exports = packages;
