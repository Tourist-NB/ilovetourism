// =====================================================
//  I LOVE TOURISM — Main JavaScript
// =====================================================

// --- Data: All Places ---
const places = [
  {
    id: "darjeeling",
    name: "Darjeeling",
    region: "North Bengal",
    category: "north-bengal",
    badge: "Queen of Hills",
    emoji: "🏔️",
    gradient: "linear-gradient(135deg, #1a5276, #2e86c1)",
    galleryColors: ["#1a5276", "#2e86c1", "#85c1e9", "#2874a6", "#d6eaf8", "#1b4f72"],
    galleryEmojis: ["🌄", "🚂", "🍵", "⛰️", "🌸", "🎍"],
    tags: ["Mountains", "Tea Gardens", "Toy Train"],
    bestTime: "Mar – May, Sep – Nov",
    image: "images/Darjeeling.jpg",
    likes: 124,
    permit: "Not Required",
    overview: "Darjeeling, often called the 'Queen of Hills', is one of the most iconic hill stations in India. Nestled in the foothills of the Himalayas in West Bengal, this charming town is world-renowned for its distinctive tea — the champagne of teas. With panoramic views of the majestic Kanchenjunga, the third-highest peak in the world, Darjeeling offers a visual spectacle that is truly breathtaking.",
    overview2: "The town's colonial-era architecture, vibrant Tibetan Buddhist monasteries, the famous Darjeeling Himalayan Railway (a UNESCO World Heritage Site), and its warm, hospitable people make it an unforgettable destination for travellers seeking natural beauty, culture, and tranquillity.",
    highlights: [
      { icon: "🌅", title: "Tiger Hill Sunrise", desc: "Witness the golden sunrise over Kanchenjunga from Tiger Hill, one of the most iconic views in the Himalayas." },
      { icon: "🚂", title: "UNESCO Toy Train", desc: "Ride the legendary Darjeeling Himalayan Railway — a narrow-gauge mountain railway and a UNESCO World Heritage Site." },
      { icon: "🍵", title: "Tea Garden Tours", desc: "Explore the lush tea estates of Happy Valley and Glenburn, learning the secrets of Darjeeling's world-famous tea." },
      { icon: "🏛️", title: "Japanese Peace Pagoda", desc: "Visit the serene Nipponzan Myohoji Buddhist Temple offering stunning valley views." },
      { icon: "🦁", title: "Padmaja Naidu Zoo", desc: "Home to rare red pandas and snow leopards, this high-altitude zoo is a must-visit for wildlife lovers." }
    ],
    infos: [
      { label: "Best Time", value: "Mar–May, Sep–Nov" },
      { label: "Altitude", value: "2,042 m" },
      { label: "Distance", value: "88 km from Siliguri" },
      { label: "Permit", value: "Not Required" },
      { label: "Language", value: "Bengali, Nepali" },
      { label: "Nearest Airport", value: "Bagdogra" }
    ]
  },
  {
    id: "gangtok",
    name: "Gangtok",
    region: "Sikkim",
    category: "sikkim",
    badge: "Capital of Sikkim",
    emoji: "🏯",
    gradient: "linear-gradient(135deg, #1e8449, #27ae60)",
    galleryColors: ["#1e8449", "#27ae60", "#82e0aa", "#1d8348", "#d5f5e3", "#0b5345"],
    galleryEmojis: ["🏯", "🙏", "🌿", "🚡", "🏔️", "🎪"],
    tags: ["Culture", "Monasteries", "Cable Car"],
    bestTime: "Mar – May, Oct – Dec",
    altitude: "1,650 m",
    distance: "114 km from Siliguri",
    likes: 0,
    permit: "ILP Required",
    overview: "Gangtok, the capital of Sikkim, is a vibrant hill city that seamlessly blends modernity with ancient traditions. Perched at an altitude of 1,650 metres in the Eastern Himalayas, the city offers stunning views of the Kanchenjunga range and is the gateway to some of the most pristine parts of Sikkim.",
    overview2: "The MG Marg — an immaculate, vehicle-free promenade — is the city's beating heart, lined with cafes, shops and eateries. Gangtok's monasteries, Tibetan culture, cable car rides, and proximity to adventure destinations like Tsomgo Lake and Nathula Pass make it a complete travel experience.",
    highlights: [
      { icon: "🏯", title: "Rumtek Monastery", desc: "One of Sikkim's largest and most sacred monasteries, home to important Buddhist relics and vibrant ceremonies." },
      { icon: "🚡", title: "Cable Car Ride", desc: "Enjoy breathtaking aerial views of Gangtok city and the valley from the famous Gangtok ropeway." },
      { icon: "🏔️", title: "Tsomgo Lake", desc: "A sacred glacial lake at 3,753m altitude, surrounded by steep mountains — spectacular in every season." },
      { icon: "🛡️", title: "Nathula Pass", desc: "Historic Indo-China border pass at 4,310m, once part of the famous Silk Road trade route." },
      { icon: "🌊", title: "MG Marg", desc: "Award-winning pedestrian promenade — perfect for strolling, shopping, and sampling local Sikkimese cuisine." }
    ],
    infos: [
      { label: "Best Time", value: "Mar–May, Oct–Dec" },
      { label: "Altitude", value: "1,650 m" },
      { label: "Distance", value: "114 km from Siliguri" },
      { label: "Permit", value: "ILP Required" },
      { label: "Language", value: "Nepali, Sikkimese" },
      { label: "Nearest Airport", value: "Pakyong Airport" }
    ]
  },
  {
    id: "pelling",
    name: "Pelling",
    region: "West Sikkim",
    category: "sikkim",
    badge: "Kanchenjunga Views",
    emoji: "🌨️",
    gradient: "linear-gradient(135deg, #6c3483, #9b59b6)",
    galleryColors: ["#6c3483", "#9b59b6", "#d7bde2", "#76448a", "#f5eef8", "#4a235a"],
    galleryEmojis: ["🌨️", "🏔️", "🛕", "🌁", "🌿", "🕊️"],
    tags: ["Scenic Views", "Monasteries", "Trekking"],
    bestTime: "Oct – Apr",
    altitude: "2,150 m",
    distance: "130 km from Gangtok",
    likes: 0,
    permit: "ILP Required",
    overview: "Pelling is a small town in West Sikkim that has emerged as one of the most popular tourist destinations, primarily due to its stunning, unobstructed view of the Kanchenjunga massif. On clear days, the panorama of snow-clad peaks stretching from horizon to horizon is one of India's most arresting sights.",
    overview2: "The recently constructed Skywalk (glass bridge), ancient Pemayangtse Monastery, the sacred Khecheopalri Lake, and the majestic Singshore Bridge — the highest bridge in Sikkim — make Pelling a destination of extraordinary beauty and spiritual significance.",
    highlights: [
      { icon: "🌉", title: "Singshore Bridge", desc: "The highest bridge in Sikkim suspended over a gorge 100m deep, offering thrilling views of the gorge below." },
      { icon: "🛕", title: "Pemayangtse Monastery", desc: "One of the oldest and most important monasteries in Sikkim, housing a remarkable seven-tier wooden model of paradise." },
      { icon: "🌊", title: "Khecheopalri Lake", desc: "A sacred wish-fulfilling lake nestled in thick forest — revered by both Buddhists and Hindus." },
      { icon: "🏔️", title: "Kanchenjunga Views", desc: "The best front-facing view of Mount Kanchenjunga (8,586m), the world's third-highest peak." },
      { icon: "🌁", title: "Skywalk Glass Bridge", desc: "India's longest skywalk offers a thrilling walk with the Himalayan gorge visible beneath your feet." }
    ],
    infos: [
      { label: "Best Time", value: "Oct–Apr" },
      { label: "Altitude", value: "2,150 m" },
      { label: "Distance", value: "130 km from Gangtok" },
      { label: "Permit", value: "ILP Required" },
      { label: "Language", value: "Nepali, Sikkimese" },
      { label: "Nearest Airport", value: "Bagdogra" }
    ]
  },
  {
    id: "kalimpong",
    name: "Kalimpong",
    region: "North Bengal",
    category: "north-bengal",
    badge: "Flower Capital",
    emoji: "🌺",
    gradient: "linear-gradient(135deg, #b7950b, #f1c40f)",
    galleryColors: ["#b7950b", "#f1c40f", "#f9e79f", "#9a7d0a", "#fef9e7", "#7d6608"],
    galleryEmojis: ["🌺", "⛪", "🏔️", "🌸", "🍊", "🕌"],
    tags: ["Floriculture", "Colonial Heritage", "Monasteries"],
    bestTime: "Mar – Jun, Sep – Dec",
    altitude: "1,250 m",
    distance: "75 km from Siliguri",
    likes: 0,
    permit: "Not Required",
    overview: "Kalimpong is a charming hill town in West Bengal's Darjeeling district, known for its colourful nurseries, colonial architecture, and multi-cultural heritage. Less crowded than Darjeeling, it offers a more relaxed, authentic experience of Himalayan life.",
    overview2: "The town is famous for its flower nurseries (particularly orchids and birds of paradise), Tibetan handicrafts, heritage churches, and the stunning backdrop of the Teesta River valley. Morgan House, the Scottish church, and ancient gompa monasteries reflect Kalimpong's rich and diverse cultural history.",
    highlights: [
      { icon: "🌺", title: "Flower Nurseries", desc: "Kalimpong supplies over 80% of India's commercial flowers — visit the stunning nurseries filled with exotic orchids." },
      { icon: "🏔️", title: "Deolo Hill", desc: "The highest point in Kalimpong at 1,704m, offering unobstructed 360° panoramic views of the Himalayan range." },
      { icon: "🛕", title: "Zang Dhok Palri Monastery", desc: "A beautifully maintained Buddhist monastery housing rare books, manuscripts, and Tibetan artefacts." },
      { icon: "⛪", title: "St. Teresa's Church", desc: "A charming colonial-era Catholic church built in 1929, featuring a serene courtyard garden." },
      { icon: "🌊", title: "Teesta Rafting", desc: "Thrilling white-water rafting on the roaring Teesta River with rapids suitable for all experience levels." }
    ],
    infos: [
      { label: "Best Time", value: "Mar–Jun, Sep–Dec" },
      { label: "Altitude", value: "1,250 m" },
      { label: "Distance", value: "75 km from Siliguri" },
      { label: "Permit", value: "Not Required" },
      { label: "Language", value: "Bengali, Nepali" },
      { label: "Nearest Airport", value: "Bagdogra" }
    ]
  },
  {
    id: "dooars",
    name: "Dooars",
    region: "North Bengal",
    category: "north-bengal",
    badge: "Gateway of Bhutan",
    emoji: "🌿",
    gradient: "linear-gradient(135deg, #1a5276, #0e6251)",
    galleryColors: ["#1a5276", "#0e6251", "#76d7c4", "#1f618d", "#d1f2eb", "#0b5345"],
    galleryEmojis: ["🐘", "🌿", "🐆", "🦚", "🌳", "🦅"],
    tags: ["Wildlife", "Jungle Safari", "National Parks"],
    bestTime: "Nov – May",
    altitude: "35–200 m",
    distance: "75 km from Siliguri",
    likes: 0,
    permit: "Not Required",
    overview: "Dooars (meaning 'doors' in the local language) is a vast stretch of forest and grassland at the foothills of the Eastern Himalayas in North Bengal, acting as the gateway to Bhutan. It encompasses India's some of the most biologically diverse ecosystems, harbouring the Gorumara, Buxa Tiger Reserve, Jaldapara, and Chapramari wildlife sanctuaries.",
    overview2: "The region is home to Indian one-horned rhinoceros, elephants, leopards, bison, wild buffalos, and an extraordinary collection of bird species. Lush tea gardens, gushing rivers, and elephant rides through the jungle make Dooars an exceptional eco-tourism destination.",
    highlights: [
      { icon: "🦏", title: "Jaldapara National Park", desc: "Home to the largest population of one-horned rhinoceros outside Assam, with elephant safaris through the park." },
      { icon: "🐆", title: "Gorumara National Park", desc: "A compact but wildlife-rich park famous for Indian bison (gaur), rhinoceros, and diverse bird species." },
      { icon: "🐅", title: "Buxa Tiger Reserve", desc: "A biosphere reserve bordering Bhutan with Bengal tigers, elephants, and spectacular forest trekking routes." },
      { icon: "🌿", title: "Murti River Camping", desc: "Camp beside the crystal-clear Murti River with forest sounds and fireflies — a magical outdoor experience." },
      { icon: "🚂", title: "Maynaguri Heritage Rail", desc: "Ride the old narrow-gauge train through the dense Dooars forests for a unique retro travel experience." }
    ],
    infos: [
      { label: "Best Time", value: "Nov–May" },
      { label: "Altitude", value: "35–200 m" },
      { label: "Distance", value: "75 km from Siliguri" },
      { label: "Permit", value: "Not Required" },
      { label: "Language", value: "Bengali, Hindi" },
      { label: "Nearest Airport", value: "Bagdogra" }
    ]
  },
  {
    id: "lachung",
    name: "Lachung & Yumthang",
    region: "North Sikkim",
    category: "sikkim",
    badge: "Valley of Flowers",
    emoji: "🌼",
    gradient: "linear-gradient(135deg, #922b21, #e74c3c)",
    galleryColors: ["#922b21", "#e74c3c", "#f1948a", "#a93226", "#fadbd8", "#7b241c"],
    galleryEmojis: ["🌼", "🏔️", "❄️", "🌸", "🌊", "🦌"],
    tags: ["Valley of Flowers", "Snow", "Adventure"],
    bestTime: "Jan – Jun",
    altitude: "2,750–4,500 m",
    distance: "120 km from Gangtok",
    likes: 0,
    permit: "ILP + RAP Required",
    overview: "Lachung is a picturesque village in North Sikkim, perched at 2,750 metres on the banks of the Lachung River. The village and its surroundings are marked by dramatic gorges, cascading waterfalls (including the famous Bhim Nala falls), apple orchards, and traditional homes.",
    overview2: "From Lachung, the famous Yumthang Valley (Valley of Flowers) and Zero Point — the last road accessible point before the Tibetan border — are a short drive away. During spring (April–June), Yumthang is carpeted with primulas, irises, and rhododendrons in a breathtaking explosion of colour.",
    highlights: [
      { icon: "🌸", title: "Yumthang Valley", desc: "The legendary Valley of Flowers, where thousands of rhododendrons bloom every spring across an alpine meadow." },
      { icon: "❄️", title: "Zero Point (Yumesamdong)", desc: "At 4,428m, this is the last motorable point near the Tibetan border, with snow year-round and stunning glacial landscapes." },
      { icon: "💧", title: "Bhim Nala Waterfall", desc: "A spectacular cascade near Lachung village that never freezes even in winter, surrounded by dense pine forests." },
      { icon: "♨️", title: "Yumesamdong Hot Springs", desc: "Natural sulphurous hot springs in the high Himalayan landscape — soothing, therapeutic, and surreal." },
      { icon: "🏔️", title: "Shingba Rhododendron Sanctuary", desc: "A protected sanctuary with 24 species of rhododendrons, ablaze with colour in March and April." }
    ],
    infos: [
      { label: "Best Time", value: "Jan–Jun" },
      { label: "Altitude", value: "2,750–4,500 m" },
      { label: "Distance", value: "120 km from Gangtok" },
      { label: "Permit", value: "ILP + RAP Required" },
      { label: "Language", value: "Lachungpa, Nepali" },
      { label: "Nearest Airport", value: "Pakyong Airport" }
    ]
  },
  {
    id: "zuluk",
    name: "Zuluk Silk Route",
    region: "East Sikkim",
    category: "sikkim",
    badge: "Ancient Silk Route",
    emoji: "🛤️",
    gradient: "linear-gradient(135deg, #4a235a, #7d3c98)",
    galleryColors: ["#4a235a", "#7d3c98", "#c39bd3", "#5b2c6f", "#e8daef", "#3b0a45"],
    galleryEmojis: ["🛤️", "🌄", "⛰️", "🏕️", "🌌", "🦅"],
    tags: ["Silk Route", "Himalaya Passes", "Adventure"],
    bestTime: "Oct – Dec, Mar – May",
    altitude: "2,700–4,200 m",
    distance: "95 km from Gangtok",
    likes: 0,
    permit: "ILP + Special Permit",
    overview: "The Zuluk Silk Route in East Sikkim is one of India's most dramatic and off-beat travel experiences. This ancient trade route, once used by Tibetan merchants and the British Army, meanders through 32 breathtaking hairpin bends offering some of the most spectacular mountain vistas in all of Sikkim.",
    overview2: "The journey passes through towering mountain passes including Nathang Valley, Kupup Lake, and Jelep La, with majestic views of Mount Kanchenjunga and Mount Chomolhari (in Bhutan). The combination of remoteness, raw Himalayan grandeur, and historical significance makes Zuluk uniquely unforgettable.",
    highlights: [
      { icon: "🛤️", title: "32 Hairpin Bends", desc: "The iconic zigzag mountain road climbs 4,000ft with mesmerising aerial views of valleys and peaks at each turn." },
      { icon: "🌄", title: "Nathang Valley", desc: "A vast alpine meadow at 4,173m — often called the 'Ladakh of Sikkim' — stunningly beautiful in every season." },
      { icon: "🌊", title: "Kupup Lake", desc: "A remote high-altitude lake near the Indo-China border, surrounded by golden meadows and snow-capped peaks." },
      { icon: "⛺", title: "Zuluk Village Stay", desc: "Sleep in traditional Bhutia homes and experience the authentic lifestyle of border communities." },
      { icon: "🌌", title: "Stargazing at Nathang", desc: "With zero light pollution at 4,000m+, Nathang Valley offers world-class stargazing under the Milky Way." }
    ],
    infos: [
      { label: "Best Time", value: "Oct–Dec, Mar–May" },
      { label: "Altitude", value: "2,700–4,200 m" },
      { label: "Distance", value: "95 km from Gangtok" },
      { label: "Permit", value: "ILP + Special Permit" },
      { label: "Language", value: "Nepali, Lepcha" },
      { label: "Nearest Airport", value: "Pakyong Airport" }
    ]
  },
  {
    id: "mirik",
    name: "Mirik",
    region: "North Bengal",
    category: "north-bengal",
    badge: "Lakeside Retreat",
    emoji: "🏞️",
    gradient: "linear-gradient(135deg, #1a5276, #2980b9)",
    galleryColors: ["#1a5276", "#2980b9", "#7fb3d3", "#1f618d", "#d6eaf8", "#154360"],
    galleryEmojis: ["🏞️", "🚣", "🌲", "🍵", "🌸", "🏔️"],
    tags: ["Lake", "Tea Gardens", "Peaceful"],
    bestTime: "Mar – Jun, Oct – Dec",
    altitude: "1,700 m",
    distance: "52 km from Siliguri",
    likes: 0,
    permit: "Not Required",
    overview: "Mirik is a serene hill station in the Darjeeling district of West Bengal, built around a picturesque lake called Sumendu. Surrounded by pine forests, orange orchards, cardamom bushes, and tea gardens, Mirik offers a quieter and more peaceful alternative to the bustle of Darjeeling.",
    overview2: "The Sumendu Lake with its charming arched footbridge is the centrepiece of Mirik, ideal for boating and scenic walks. The nearby Thurbo and Castleton tea estates add a lush green backdrop, while the distant views of Kanchenjunga make Mirik a deeply satisfying mountain escape.",
    highlights: [
      { icon: "🚣", title: "Sumendu Lake Boating", desc: "Paddle across the tranquil Sumendu Lake and walk the iconic arched footbridge for memorable views." },
      { icon: "🍵", title: "Thurbo Tea Estate", desc: "One of the finest Darjeeling tea estates producing prized first-flush teas — tours available and highly recommended." },
      { icon: "🌲", title: "Pine Forest Walk", desc: "Stroll through fragrant pine and rhododendron forests with birdsong and cool mountain air all around." },
      { icon: "🍊", title: "Orange Orchard Trail", desc: "Walk through Mirik's famous orange orchards — especially beautiful during the October harvest season." },
      { icon: "🇧🇩", title: "Pasupati Market", desc: "A unique Indo-Nepal border market where you can explore Nepali goods, textiles, and local handicrafts." }
    ],
    infos: [
      { label: "Best Time", value: "Mar–Jun, Oct–Dec" },
      { label: "Altitude", value: "1,700 m" },
      { label: "Distance", value: "52 km from Siliguri" },
      { label: "Permit", value: "Not Required" },
      { label: "Language", value: "Bengali, Nepali" },
      { label: "Nearest Airport", value: "Bagdogra" }
    ]
  }
];

// --- State ---
let currentPage = 'home';
let activeFilter = 'all';
let currentLightboxImgEl = null;

// --- DOM Ready ---
document.addEventListener('DOMContentLoaded', () => {
  buildPlaceCards();
  initNav();
  initFilters();
  initScrollAnimations();
  initHamburger();
  initLightbox();
  initStats();
  buildFeaturedMiniCards();
});

// =====================================================
//  BUILD PLACE CARDS
// =====================================================
function buildPlaceCards() {
  const grid = document.getElementById('placesGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const filtered = activeFilter === 'all' ? places : places.filter(p => p.category === activeFilter);
  filtered.forEach(place => {
    const card = document.createElement('div');
    card.className = 'place-card fade-up';
    card.dataset.category = place.category;
    card.innerHTML = `
      <div class="card-image-wrap" onclick="openDescriptionPopup('${place.id}')">
        ${place.image
        ? `<img src="${place.image}" alt="${place.name}">`
        : `<div class="card-img-placeholder" style="background:${place.gradient};">${place.emoji}</div>`
      }
        <span class="card-badge">${place.badge}</span>
        <button class="card-fav" onclick="toggleLike('${place.id}', this, event)" title="Like this place">
          <span class="heart-icon">🤍</span>
          <span class="like-count">${place.likes}</span>
        </button>
      </div>
      <div class="card-body">
        <div class="card-location">📍 ${place.region}</div>
        <h3 class="card-title">${place.name}</h3>
        <p class="card-desc">${place.overview}</p>
        <div class="card-meta">
          <div class="card-tags">
            ${place.tags.map(t => `<span class="tag">${t}</span>`).join('')}
          </div>
          <a href="#" class="card-link" onclick="openPlace('${place.id}', event)">Explore →</a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
  // Trigger animation
  setTimeout(() => {
    document.querySelectorAll('.place-card').forEach(c => c.classList.add('visible'));
  }, 100);
}

// =====================================================
//  FEATURED MINI CARDS
// =====================================================
function buildFeaturedMiniCards() {
  const container = document.getElementById('featuredMiniCards');
  if (!container) return;
  const featured = places.slice(0, 4);
  container.innerHTML = featured.map(p => `
    <div class="featured-mini-card" onclick="openPlace('${p.id}')">
      ${p.image
      ? `<div class="mini-icon" style="padding:0;overflow:hidden;"><img src="${p.image}" style="width:100%;height:100%;object-fit:cover;"></div>`
      : `<div class="mini-icon">${p.emoji}</div>`
    }
      <div>
        <div class="mini-name">${p.name}</div>
        <div class="mini-region">📍 ${p.region}</div>
      </div>
    </div>
  `).join('');
}

// =====================================================
//  OPEN PLACE DETAIL PAGE
// =====================================================
function openPlace(id, e) {
  if (e) e.preventDefault();
  const place = places.find(p => p.id === id);
  if (!place) return;

  const homePage = document.getElementById('homePage');
  const placePage = document.getElementById('placePage');

  // Build gallery items
  const galleryHTML = place.galleryEmojis.map((emoji, i) => `
    <div class="gallery-item" style="background:${place.galleryColors[i]};"
         onclick="openLightbox(this, '${emoji}', '${place.name}')">
      <div class="g-placeholder" style="background:${place.galleryColors[i]};">${emoji}</div>
    </div>
  `).join('');

  placePage.innerHTML = `
    <section class="place-hero">
      <div class="place-hero-bg" style="${place.image ? `background: url('${place.image}') center center / cover no-repeat;` : `background:${place.gradient};`}"></div>
      <div class="place-hero-overlay"></div>
      <div class="place-hero-content">
        <button class="back-btn" onclick="goHome()">← Back to All Places</button>
        <div class="hero-badge" style="margin-bottom:0.8rem;">
          <span>${place.emoji}</span> ${place.badge}
        </div>
        <h1 class="place-hero-title">${place.name}</h1>
        <div class="place-hero-region">📍 ${place.region} &nbsp;|&nbsp; 🏔️ ${place.altitude}</div>
      </div>
    </section>

    <section class="place-detail">
      <div class="place-detail-inner">
        <div class="place-detail-grid">
          <div class="place-detail-main">
            <h2 class="place-overview-title">About ${place.name}</h2>
            <p class="place-overview-text">${place.overview}</p>
            <p class="place-overview-text">${place.overview2}</p>

            <div class="place-highlights">
              <h3 class="highlights-title">🌟 Top Attractions</h3>
              <div class="highlight-list">
                ${place.highlights.map(h => `
                  <div class="highlight-item">
                    <span class="highlight-icon">${h.icon}</span>
                    <div class="highlight-text">
                      <strong>${h.title}</strong>
                      <span>${h.desc}</span>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="place-sidebar">
            <div class="sidebar-card">
              <div class="sidebar-card-title">📋 Quick Info</div>
              ${place.infos.map(i => `
                <div class="info-row">
                  <span class="info-label">${i.label}</span>
                  <span class="info-value">${i.value}</span>
                </div>
              `).join('')}
            </div>
            <div class="sidebar-card">
              <div class="sidebar-card-title">📅 Best Time to Visit</div>
              <p style="font-size:0.88rem;color:#6b7280;line-height:1.6;">${place.bestTime} — When weather is most pleasant and all roads are accessible.</p>
              <a href="#gallery-${place.id}" class="visit-btn">📸 View Photo Gallery</a>
            </div>
            <div class="sidebar-card" style="background:linear-gradient(135deg,#0b3d2e,#0f7a5a);color:white;">
              <div class="sidebar-card-title" style="color:#f5c842;">💡 Travel Tips</div>
              <p style="font-size:0.85rem;opacity:0.82;line-height:1.65;">Carry warm clothing even in summer. Acclimatise gradually to avoid altitude sickness. Always carry a valid ID for permit verification.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="place-gallery" id="gallery-${place.id}">
      <div class="place-gallery-inner">
        <div class="section-header" style="text-align:left;margin-bottom:2rem;">
          <span class="section-tag">Photo Library</span>
          <h2 class="section-title" style="font-size:1.8rem;">Gallery — ${place.name}</h2>
        </div>
        <div class="gallery-grid">${galleryHTML}</div>
      </div>
    </section>
  `;

  homePage.style.display = 'none';
  placePage.style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
  currentPage = 'place';
}

function goHome() {
  const homePage = document.getElementById('homePage');
  const placePage = document.getElementById('placePage');
  homePage.style.display = 'block';
  placePage.style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
  currentPage = 'home';
}

// =====================================================
//  FILTER TABS
// =====================================================
function initFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      buildPlaceCards();
    });
  });
}

// =====================================================
//  LIKES & FAVOURITES
// =====================================================
function toggleLike(id, btn, e) {
  e.stopPropagation();
  const place = places.find(p => p.id === id);
  if (!place) return;

  const heart = btn.querySelector('.heart-icon');
  const count = btn.querySelector('.like-count');

  if (btn.classList.contains('active')) {
    place.likes--;
    btn.classList.remove('active');
    heart.textContent = '🤍';
  } else {
    place.likes++;
    btn.classList.add('active');
    heart.textContent = '❤️';
  }
  count.textContent = place.likes;
}

// =====================================================
//  NAVBAR
// =====================================================
function initNav() {
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });
}

function initHamburger() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (!hamburger) return;
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// =====================================================
//  SCROLL ANIMATIONS
// =====================================================
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

// =====================================================
//  STATS COUNTER
// =====================================================
function initStats() {
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

function animateCount(el) {
  const target = parseInt(el.dataset.count);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current) + (el.dataset.suffix || '');
  }, 16);
}

// =====================================================
//  LIGHTBOX
// =====================================================
function initLightbox() {
  const lb = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lightboxClose');
  if (!lb) return;
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
  closeBtn.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
}

function openDescriptionPopup(id) {
  const place = places.find(p => p.id === id);
  if (!place) return;

  const lb = document.getElementById('lightbox');
  const content = document.getElementById('lightboxContent');
  const caption = document.getElementById('lightboxCaption');

  content.innerHTML = `
    <div class="lb-popup-grid">
      <div class="lb-popup-img">
        ${place.image
      ? `<img src="${place.image}" alt="${place.name}">`
      : `<div class="lb-emoji-placeholder" style="background:${place.gradient}">${place.emoji}</div>`
    }
      </div>
      <div class="lb-popup-info">
        <h2 class="lb-popup-title">${place.name}</h2>
        <div class="lb-popup-location">📍 ${place.region}</div>
        <div class="lb-popup-desc">
          <p>${place.overview}</p>
          <p>${place.overview2}</p>
        </div>
        <button class="lb-popup-btn" onclick="openPlace('${place.id}'); closeLightbox();">View Full Details</button>
      </div>
    </div>
  `;
  caption.textContent = ''; // Clear simple caption
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function openLightbox(el, emoji, placeName) {
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxContent');
  const lbCaption = document.getElementById('lightboxCaption');
  const bg = window.getComputedStyle(el).background;

  // Show emoji in a styled div
  lbImg.style.cssText = ''; // Reset grid styles
  lbImg.innerHTML = `
    <div style="width:400px;height:300px;background:${el.style.background || bg};
      display:flex;align-items:center;justify-content:center;
      font-size:8rem;border-radius:16px;">
      ${emoji}
    </div>
  `;
  lbCaption.textContent = `${placeName} — Photo Gallery`;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  lb.classList.remove('open');
  document.body.style.overflow = '';
}

// =====================================================
//  SMOOTH SCROLL ANCHOR
// =====================================================
document.addEventListener('click', (e) => {
  const anchor = e.target.closest('a[href^="#"]');
  if (anchor) {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }
});

// =====================================================
//  NEWSLETTER
// =====================================================
function subscribeNewsletter(e) {
  e.preventDefault();
  const input = document.getElementById('newsletterEmail');
  const btn = document.getElementById('newsletterBtn');
  if (!input.value) return;
  btn.textContent = '✅ Subscribed!';
  btn.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
  input.value = '';
  setTimeout(() => {
    btn.textContent = 'Subscribe';
    btn.style.background = '';
  }, 3000);
}
