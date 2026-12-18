/* ==========================================================================
   SITE CONTENT — Baroć EPK
   Everything on the page lives here. Anything containing "TBC" shows with a
   dotted underline until it is replaced.

   PHOTOS   assets/img/photos/p01–p27.jpg (tools/photo-map.txt says which
            original each one is). Swap a number below to change a photo.
   TRACKS   drop the audio as audio/<no>.mp3 and set `src` for that track.
   MIXES    `sc` = SoundCloud track id, `yt` = YouTube video id.
   ========================================================================== */

window.SITE = {
  person: {
    name: "Baroć",
    email: "baroc.booking@gmail.com",
    links: [
      { label: "Resident Advisor", href: "https://ra.co/dj/baroc" },
      { label: "SoundCloud", href: "https://soundcloud.com/baroc-co" },
      { label: "Instagram", href: "https://www.instagram.com/baroc___/" }
    ]
  },

  /* which photo goes where (numbers = assets/img/photos/pNN.jpg) */
  photos: {
    bio: "p17",
    press: ["p01", "p13", "p02", "p07", "p25", "p10", "p18"]
  },

  /* ---- SHORT BIO: the credentials list under the text ---- */
  cred: [
    { k: { en: "Collection", de: "Sammlung" }, v: ["Modern & Classic House", "Tech House", "Dub / Dub House", "Downtempo", { en: "’60s–’70s and Modern Turkish Records", de: "Türkische Platten der 60er–70er und von heute" }] },
    { k: { en: "Berlin", de: "Berlin" }, v: ["OXI Club", "Aeden", "ikii Berlin", "Orangerie"] },
    { k: { en: "Istanbul", de: "Istanbul" }, v: ["Zorlu PSM", "Frankhan", "RX Istanbul", "Gizli Bahçe"] },
    { k: { en: "Also played in", de: "Außerdem in" }, v: ["Amsterdam", "Barcelona", "Prague", "Rotterdam", "Vienna"] },
    { k: { en: "Radio", de: "Radio" }, v: ["Operator Radio", "Bulbul Radio", "Radio Rudina", "APRH Radio", "HCKR Radio", "RES Radio"] },
    { k: { en: "Shared lineups", de: "Lineups mit" }, v: ["Mama Snake", "Jonny Rock", "Nene H", "Luke Alessi"] },
    { k: { en: "Release", de: "Release" }, v: ["“Asian Groove” — Rave Your Soul, K.T. VA, 2023"] }
  ],

  /* ---- MIXES: 2 × SoundCloud, 1 × YouTube ---- */
  mixes: [
    { title: "APRH Radio #11", where: "SoundCloud", sc: "2327789945", cover: "assets/img/mixes/m01.jpg",
      meta: { en: "Guest mix for APRH Records · vinyl only", de: "Gastmix für APRH Records · nur Vinyl" } },
    { title: "Bulbul Radio 039", where: "SoundCloud", sc: "1967367167", cover: "assets/img/mixes/m02.jpg",
      meta: { en: "Guest mix for Bulbul Berlin", de: "Gastmix für Bulbul Berlin" } },
    { title: "Gizli Bahçe Istanbul — Birthday Mix", where: "SoundCloud", sc: "1930544411", cover: "assets/img/mixes/m03.jpg",
      meta: { en: "Live at Gizli Bahçe, 20.09.2024", de: "Live im Gizli Bahçe, 20.09.2024" } },
    { title: "Live in Utero #251", where: "YouTube", yt: "4OHjOMFpc_U", cover: "assets/img/mixes/m04.jpg",
      meta: { en: "House mix · All Mega presents · KOF Project", de: "House-Mix · All Mega presents · KOF Project" } },
    { title: "Operator Radio", where: "SoundCloud", sc: "1753734483", cover: "assets/img/mixes/m05.jpg",
      meta: { en: "Radio show, 10.02.2024", de: "Radiosendung, 10.02.2024" } },
    { title: "Roroland Opening", where: "SoundCloud", sc: "2421844284", cover: "assets/img/mixes/m06.jpg",
      meta: { en: "Downtempo opening set", de: "Downtempo-Opening-Set" } }
  ],
  mixesShown: 3,   /* how many mixes show before the ↓ arrow */

  /* ---- PRESS VIDEOS: same strip as the photos. media/<id>/ holds full.mp4, preview.mp4, poster.jpg (tools/encode-media.sh) ---- */
  pressVideos: [
    { id: "v06", title: "Frankhan ’26", vertical: true },
    { id: "v04", title: "Roro Festival — Night", vertical: true },
    { id: "v15", title: "RX Istanbul", vertical: true },
    { id: "v13", title: "Operator Radio", vertical: false },
    { id: "v12", title: "Radio Rudina", vertical: false },
    { id: "v14", title: "Sumahan", vertical: true },
    { id: "v01", title: "Frankhan ’25", vertical: false },
    { id: "v10", title: "Roro Festival — Day", vertical: true },
    { id: "v11", title: "Bonjuk Bay", vertical: true }
  ],

  /* ---- TRACKS: 6 unreleased. src = a 2-minute preview (tools/make-previews.py); pv = [start s, length s] inside the full track (dur s); peaks = the WHOLE track ----
     title / bpm / key / len are placeholders until the files arrive. */
  tracks: [
    { title: "Derin", bpm: "", key: "", len: "5:28", dur: 328, pv: [88, 120], src: "audio/01-derin.mp3",
      peaks: [96,89,98,89,79,100,86,87,96,82,90,84,83,92,81,81,79,81,89,84,79,69,84,85,88,78,84,86,80,91,80,82,74,84,84,87,80,87,78,83,87,79,80,34,43,57,48,45,59,50,47,48,54,55,78,80,84,80,78,85,80,84,79,79,81,78,83,85,76,82,79,78,84,77,82,76,84,95,89,87,91,82,81,89,79,84,81,82,91,83,80,91,83,88,89,83,91,82,83,91,83,78,89,83,98,82,82,91,88,87,100,84,90,91,86,99,85,83,79,14] },
    { title: "Levant", bpm: "", key: "", len: "5:20", dur: 320, pv: [113, 120], src: "audio/02-levant.mp3",
      peaks: [92,96,93,94,94,95,96,93,96,93,93,92,95,94,94,92,95,92,95,91,95,90,95,88,95,92,95,94,93,95,92,94,91,100,94,98,94,98,93,97,92,98,74,79,90,93,86,91,89,91,91,91,90,90,91,90,92,88,88,89,90,90,90,89,84,89,92,89,91,85,93,87,93,87,91,81,89,92,89,91,89,90,89,89,87,94,90,93,90,95,91,96,90,95,89,94,91,92,93,93,95,93,96,93,95,93,94,94,94,92,93,91,95,93,96,92,96,91,95,14] },
    { title: "Genau", bpm: "", key: "", len: "6:24", dur: 384, pv: [95, 120], src: "audio/03-genau.mp3",
      peaks: [87,83,85,85,86,81,82,81,82,80,85,85,87,83,69,59,57,56,57,77,82,98,84,92,93,82,100,83,89,93,90,95,84,92,90,93,95,85,92,25,30,26,31,38,28,32,35,41,57,88,88,90,85,87,83,89,87,85,83,80,92,88,79,91,81,87,84,91,92,87,93,84,91,62,65,48,18,49,88,93,92,85,98,86,93,95,83,92,84,90,94,88,94,83,96,90,86,87,83,84,86,86,89,78,85,84,88,32,14,14,14,14,14,14,14,14,14,14,14,14] },
    { title: "I’m in Istanbul", bpm: "", key: "", len: "5:33", dur: 333, pv: [142, 120], src: "audio/04-im-in-istanbul.mp3",
      peaks: [82,83,77,83,82,78,83,82,79,82,81,67,83,81,80,83,83,78,83,81,80,83,68,33,41,38,34,41,36,38,38,41,37,99,89,94,95,87,93,96,86,93,94,87,92,83,87,94,94,87,96,91,88,94,91,88,77,77,79,86,76,81,39,20,22,20,19,99,95,88,99,94,87,95,94,87,96,92,88,95,92,90,93,93,89,90,88,88,89,90,53,16,26,22,18,74,100,95,91,92,93,90,91,94,89,93,93,82,93,92,88,93,79,76,83,86,75,83,57,14] },
    { title: "Chaos in the CDV", bpm: "", key: "", len: "5:17", dur: 317, pv: [126, 120], src: "audio/05-chaos-in-the-cdv.mp3",
      peaks: [19,18,15,22,21,16,26,19,16,23,21,40,62,68,67,68,72,72,70,76,61,78,70,99,89,90,91,88,93,88,91,87,94,85,87,89,92,87,91,87,88,92,87,92,89,71,74,91,87,94,84,92,87,87,89,88,88,88,74,61,59,72,59,63,69,73,63,66,77,65,100,91,85,93,87,89,87,91,85,92,87,89,87,90,88,87,90,88,90,88,92,86,94,82,89,86,91,86,88,88,87,88,88,90,84,92,87,91,87,94,85,93,89,87,92,89,79,25,14,14] },
    { title: "I Like Shiraz", bpm: "", key: "", len: "7:04", dur: 424, pv: [220, 120], src: "audio/06-i-like-shiraz.mp3",
      peaks: [70,68,66,66,71,70,67,66,61,66,68,67,65,66,65,69,67,62,67,64,68,63,93,94,93,95,96,91,94,93,98,93,91,94,93,88,96,89,96,93,68,64,64,68,84,94,97,92,95,92,97,93,90,95,92,94,96,92,94,92,97,89,65,66,67,68,69,67,66,66,68,26,19,19,19,21,22,20,20,24,100,93,91,95,90,93,97,92,87,93,96,93,91,95,93,95,96,79,68,65,67,64,87,95,95,94,82,93,95,93,96,93,92,95,94,67,14,14,14,14] }
  ],

  /* ---- WHAT TEMPO? ---- */
  now: {
    episode: "ep.01 — soft affair",
    date: "2026-12-15T18:00:00+01:00",
    time: "18:00–00:00",
    venue: "Secret Location",
    /* each artist links to their Instagram */
    exhibition: [
      ["Angel Schneider-Reuter", "angel.schneiderreuter"], ["Elly Pugh", "elly.pgh"], ["Elizaveta Bogachova", "lisa.bogachova"],
      ["Deniz Cınbıl", "denizzzc"], ["Petra Huberova", "huberovapetra"], ["Selin Tahtakılıç", "selin.tahtakilic"]
    ],
    /* one entry per slot; a b2b slot holds two artists */
    djs: [
      [["NicoFiftyfour", "nicofiftyfour"]],
      [["Ima", "imasudeniz"], ["Ossios", "ossiossios"]],
      { guest: true, a: [["Baroć", "baroc___"]] }
    ],
    link: "https://luma.com/qx7m9acf",
    telegram: "https://t.me/+2nn-t_sIdj43NDU0"
  },

  /* ---- KOF PROJECT: the DJ / scene side ---- */
  kof: {
    youtube: "https://www.youtube.com/@kof.project",
    instagram: "https://www.instagram.com/kofproject/",
    stats: [
      { value: 4,   suffix: "",  label: { en: "Years running the platform", de: "Jahre KOF" } },
      { value: 300, suffix: "+", label: { en: "Artists given a stage", de: "Artists auf der Bühne" } },
      { value: 266, suffix: "",  label: { en: "One-hour sets, free on YouTube", de: "Einstündige Sets, frei auf YouTube" } }
    ],
    highlights: [
      { what: { en: "The archive", de: "Das Archiv" }, who: "YouTube",
        en: "266 one-hour sets by Istanbul DJs, recorded and published free for anyone to hear.",
        de: "266 einstündige Sets Istanbuler DJs, aufgenommen und frei für alle veröffentlicht." },
      { what: "In-Store Sessions", who: "Analog Kültür",
        en: "DJ sets recorded inside the record store, putting local selectors next to the crates.",
        de: "DJ-Sets im Plattenladen aufgenommen, lokale Selector*innen direkt neben den Kisten." },
      { what: "Mahalle Mix", who: "Olmeca — Pernod Ricard",
        en: "A three-part neighbourhood mix series that brought brand budgets to the city’s DJs.",
        de: "Eine dreiteilige Neighbourhood-Mix-Serie, die Geld von Marken zu den DJs der Stadt brachte." },
      { what: "KOF Stage", who: "Istanbul Coffee Festival",
        en: "A stage programmed by KOF, bringing club music to a daytime crowd.",
        de: "Eine von KOF kuratierte Bühne, Clubmusik für ein Tagespublikum." },
      { what: "Sıra Nights", who: "Şahika",
        en: "An event series produced by KOF.",
        de: "Eine von KOF produzierte Eventreihe." },
      { what: "KOF × Berlin", who: "Zemin Berlin",
        en: "The first KOF night in Berlin.",
        de: "Die erste KOF-Nacht in Berlin." }
    ]
  },

  /* ---- VINYL: the little record. Baroć's house playlist (Dec 2026) + the Jazzoć 2 + 3 crates from barandavutoglu.de. ---- */
  vinyl: {
    tracks: [
      { a: "2raumwohnung", t: "Ich und Elaine (2raum Club)" },
      { a: "Culture Beat feat. Jo van Nelsen", t: "Der Erdbeermund" },
      { a: "Bjørn Torske", t: "Oppi Ura" },
      { a: "Frankey & Sandrino", t: "Ways of the Sun", q: "Frankey & Sandrino Ways Of The Sun" },
      { a: "", t: "Clarke Boland (Original Mix)", q: "Clarke Boland Original Mix" },
      { a: "", t: "Nicholas ft. Nikki-O", q: "Nicholas Nikki-O" },
      { a: "Freestyle Man, George Spruce", t: "Gotta Need", q: "Freestyle Man George Spruce Gotta Need" },
      { a: "Baby Ford", t: "Gravy Train (Deep Edit)" },
      { a: "The Timewriter & Sid Thomson", t: "Life Is Just a Time" },
      { a: "Abacus", t: "How U Do It" },
      { a: "Moana Pozzi", t: "Bonita (MIURA Edit)", q: "MIURA Moana Pozzi Bonita" },
      { a: "Sacred Soul feat. Janine V", t: "In a Foreign Land" },
      { a: "Bs As Deep", t: "Blow Ahhh" },
      { a: "", t: "Feeling Loose (Original Mix)", q: "Feeling Loose Original Mix house" },
      { a: "Patrick Turner", t: "Organica (That Place)" },
      { a: "Rob Paine & Willyum ft. Bohiti", t: "Time (Willyum's Mix)", q: "Rob Paine Willyum Bohiti Time" },
      { a: "Nova Scotia", t: "Loose Leaves (Bryan Robson's 4/4 Mix)" },
      { a: "", t: "Sundance (Original Mix)", q: "Sundance Original Mix deep house" },
      { a: "Marschmellows", t: "Love Avout Live (Version)", q: "Marschmellows Love Avout Live" },
      { a: "Bobby Dreams", t: "Creepin'" },
      { a: "Mac-Kee", t: "House Music" },
      { a: "Sean Dimitrie, Christina Nguyen", t: "Every Players Dr…", q: "Sean Dimitrie Christina Nguyen Every Players" },
      { a: "Undercover", t: "U Can Run (Silicon Soul Mix)", q: "Undercover Silicon Soul U Can Run Mix" },
      { a: "Pete Moss", t: "Right On" },
      { a: "Inland Knights", t: "Souldoubt" },
      { a: "Echomen", t: "Thru 2 You (C.J. One Vocal Mix)" },
      { a: "Machomovers", t: "Turn the Tide (Panorama's Sunrise Mix)", q: "Machomovers Turn the Tide Panorama Sunrise" },
      { a: "", t: "Brett Johnson, Dave Barker, Mike Shannon, Deadbeat", q: "Brett Johnson Dave Barker Mike Shannon Deadbeat" },
      { a: "Lake People / Llewellyn / Amrint Keen", t: "Tomorrow's…", q: "Lake People Llewellyn Amrint Keen Tomorrow" },
      { a: "Mac-Kee", t: "No More Funk" },
      { a: "", t: "Noel Nanton feat. Sandi Flores", q: "Noel Nanton Sandi Flores" },
      { a: "Toolate Groove", t: "Rhythm in My Thoughts" },
      { a: "Fresh & Low", t: "Love Capsule Deluxe (Vocal Mix)" },
      { a: "The Bahama Soul Club", t: "Ain't Nobody's Biz-Ness If I Do" },
      { a: "Dialog", t: "Respect", q: "Dialog Respect house" },
      { a: "Rhythm & Sound", t: "Free for All (Soundstream)", q: "Rhythm & Sound Free For All Soundstream" },
      { a: "Cécille Records", t: "De Bongo Man" },
      { a: "K' Alexi Shelby", t: "Grand High Priest (Remix)", q: "K Alexi Shelby Grand High Priest Remix" },
      { a: "Middle James", t: "Goose Chase" },
      { a: "Dee Zee", t: "I Have a Feeling (Soul Purpose Remix)" },
      { a: "", t: "Andrey Djackonda & Ovil", q: "Andrey Djackonda Ovil" },
      { a: "Peven Everett", t: "Stuck (Original)" },
      { a: "The Bam Jam Band", t: "Keepin' On" },
      { a: "Marshall Jefferson vs. Noosa Heads", t: "Mushrooms" },
      { a: "Ahmed Malek", t: "Maya" },
      { a: "Akalé Wubé", t: "Kidus à Cent Dix" },
      { a: "Al Massrieen", t: "Betebki Leh" },
      { a: "Al Massrieen", t: "Men Awel Deqiqa" },
      { a: "Al Massrieen", t: "Sah" },
      { a: "Ali Omar", t: "Love (500 Grams of Hashish)" },
      { a: "Alípio Martins", t: "Velho Zuza" },
      { a: "Antena", t: "Bye Bye Papaye" },
      { a: "Antena", t: "Camino Del Sol" },
      { a: "Antena", t: "Sissexa" },
      { a: "Archie James Cavanaugh", t: "Foolin’" },
      { a: "Mikail Geleyn", t: "Aynı (Edit)", q: "Aynı Mikail Geleyn Edit" },
      { a: "Daniel Forestal Et Sa Guitare", t: "Disques Debs International Vol. 1", q: "Daniel Forestal Et Sa Guitare" },
      { a: "Derya Yıldırım & Grup Şimşek", t: "Ayşe Halam Arıyor" },
      { a: "Derya Yıldırım & Grup Şimşek", t: "Bal" },
      { a: "Derya Yıldırım & Grup Şimşek", t: "Darıldım Darıldım" },
      { a: "Dhaima", t: "Don’t Feel No Way" },
      { a: "Dhaima", t: "Surrender" },
      { a: "Gabriels", t: "Remember Me (Discomack Edit)", q: "Discomack Gabriels Remember Me" },
      { a: "Sounds of Blackness", t: "Soul Holiday (Discomack Edit)", q: "Discomack Sounds of Blackness Soul Holiday" },
      { a: "DjeuhDjoah & Lieutenant Nicholson", t: "Tout le monde" },
      { a: "Fontaines D.C.", t: "A Hero’s Death" },
      { a: "Gaudi + Savona", t: "Chan Chan In Dub (ft. Buena Vista Social Club)" },
      { a: "Genesis Owusu", t: "Waitin’ On Ya" },
      { a: "Girma Bèyènè & Akalé Wubé", t: "Bèmèlkesh Aydèlèm" },
      { a: "Girma Bèyènè & Akalé Wubé", t: "Enkèn Yèlélèbesh" },
      { a: "Girma Bèyènè & Akalé Wubé", t: "Muziqawi Silt" },
      { a: "Guy Conquette", t: "Assez Fait Cancan" },
      { a: "Bay City Rollers", t: "Just a Little Love" },
      { a: "Koumbit", t: "Lagé Yo" },
      { a: "Kyle Krone", t: "Vanilla Sun" },
      { a: "Lamanite Generation", t: "Friendship Fire" },
      { a: "Lewis OfMan", t: "Siesta Freestyle (feat. Alicia Te Quiero)" },
      { a: "Mark Hawkins", t: "Time & Space" },
      { a: "Mo Kolours", t: "Kochirakoso" },
      { a: "Mo Kolours", t: "Magic Momentum" },
      { a: "Dennis Edwards", t: "Don’t Look Any Further (Perugino Edit)", q: "Perugino Dennis Edwards Don't look any further" },
      { a: "Pan Ron & Korn Phnao", t: "Pnhaeu Samnieng" },
      { a: "Popa", t: "Io Lei e Tu" },
      { a: "Roberto Carlos", t: "O Calhambeque" },
      { a: "Rupa", t: "Aaj Shanibar" },
      { a: "Rupa", t: "East West Shuffle" },
      { a: "PH feat. Stevie Wonder", t: "Edit", q: "PH Stevie Wonder edit" },
      { a: "The Bongo Hop", t: "L’Autre Quai" },
      { a: "Barry White & Stevie Wonder", t: "Take Me Away (Edit)", url: "https://youtu.be/bDycq1cCZzg" },
      { a: "The Emperor Machine", t: "S-S-S Single Bed" },
      { a: "Talking Heads", t: "This Must Be the Place (Naive Melody)" },
      { a: "Evinha", t: "Esperar Pra Ver" },
      { a: "Al Kent", t: "Nice To Be" },
      { a: "SB Editz", t: "Debbie Does Delay", q: "Jad & The Debbie Does Delay SB Editz" },
      { a: "Zohra", t: "Badala Zamana" },
      { a: "Freedom", t: "Vem var han" },
      { a: "Vulfmon", t: "Got To Be Mine" },
      { a: "Yves Simon", t: "Au pays des merveilles de Juliet" },
      { a: "Letta Mbulu", t: "Kilimanjaro" },
      { a: "Milton Hamilton", t: "We Have All The Time" },
      { a: "Delegation", t: "Oh Honey" },
      { a: "Blue Six", t: "I’ve Given Enough" },
      { a: "Lisa Ono", t: "Bésame Mucho" },
      { a: "Micromecha", t: "On The Lookout" },
      { a: "Mr. Oizo & Phra", t: "Sylvie" },
      { a: "Music For Dreams", t: "Fühl Dich Frei (Basso’s Maxi Version)", q: "Music For Dreams Fühl Dich Frei Basso" },
      { a: "Oracle Sisters", t: "Blue Left Hand" },
      { a: "Pedro Mizutani & Skinshape", t: "Eu Pensei" },
      { a: "Sade", t: "Smooth Operator" },
      { a: "Sade", t: "The Sweetest Taboo" },
      { a: "Sade", t: "Paradise" },
      { a: "Sade", t: "Nothing Can Come Between Us" },
      { a: "Samba Touré", t: "Chiri Hari" },
      { a: "Soulstance feat. Lo Greco Bros", t: "Genesi" }
    ]
  },

  /* ---- INTERFACE TEXT ---- */
  i18n: {
    en: {
      "nav.bio": "Bio", "nav.mixes": "Mixes", "nav.tracks": "Baroć Trax", "nav.tracksTag": "6 unreleased", "nav.projects": "Projects", "nav.media": "Photos & Videos", "nav.contact": "Contact", "nav.menu": "Menu", "nav.close": "Close",
      "side.role": "DJ & Producer",
      "intro.1": "Hey, it’s Baroć, a Berlin-based", "intro.2": "DJ", "intro.3": "Producer",
      "intro.4": "Deep, minimal & dreamy house, mostly on vinyl.", "intro.5": "Rooted in the Levant, shaped by Istanbul.",
      "vinyl.hint": "tap for a track", "vinyl.lbl": "Baroć recommends", "vinyl.listen": "Listen", "vinyl.next": "another one", "vinyl.aria": "Record: get a song recommendation",
      "bio.lbl": "Bio",
      "bio.short": "Baroć is a Berlin-based DJ and producer with roots in the Levant and a musical background shaped by Istanbul’s underground scene. His sound bridges classic and contemporary house, combining warm grooves, dub influences and dreamy textures. His selections also extend to downtempo, drawing from a diverse range of genres and moods. Two things guide his approach: good ingredients and an instinct for what the moment calls for.",
      "mixes.title": "Latest Mixes", "mixes.more": "More mixes", "mixes.less": "Show less", "mixes.play": "Play", "mixes.soon": "Link coming soon", "mixes.note": "Players load only when you press play.",
      "tracks.lbl": "Unreleased — catalogue", "tracks.title": "Baroć Trax",
      "tracks.text": "Six unreleased productions. Press play on any of them.",
      "tracks.idle": "Select a track", "tracks.playing": "Now playing", "tracks.soon": "Audio coming soon", "tracks.released": "Released", "tracks.bandcamp": "Listen on Bandcamp", "tracks.vol": "Volume", "tracks.note": "Labels: private streams and WAVs on request.",
      "int.lbl": "Projects", "int.h": "If you’re curious about what I did, or what I’m doing now…", "int.go": "Keep scrolling", "int.skip": "Skip to photos & videos",
      "now.lbl": "Now — Berlin", "now.lblPast": "Series · Berlin", "now.roleL": "Role", "now.role": "Creator & Producer", "now.curator": "Curator",
      "now.text": "A series I created and produce in Berlin: a mini exhibition and a listening session in one evening. The first episode took place on 15 December, with nine artists and 70⁠–⁠80 guests.",
      "now.exhibition": "Exhibition", "now.djs": "DJs", "now.date": "Date", "now.rsvp": "RSVP on Luma", "now.venue": "Venue", "now.guest": "surprise guest", "now.tg": "Join the Telegram group",
      "now.in": "In {n} days", "now.tomorrow": "Tomorrow", "now.today": "Tonight", "now.past": "Past episode",
      "kof.sub": "Founder / Creative Director · Istanbul",
      "kof.intro": "An independent electronic music platform I built with my team in Istanbul. For four years we archived the city’s electronic music, backed its artists and held a safe space for the scene. Every set went online, free to hear.",
      "kof.watch": "Watch", "kof.hl": "For the scene", "kof.yt": "YouTube archive", "kof.view": "Play",
      "pv.title": "Press videos", "pv.note": "Tap a video to play it. Free to use for press and promotion.", "pv.soon": "Video coming soon",
      "press.title": "Press photos", "press.kit": "Press kit (PDF)", "press.note": "Tap a photo to see it full size. Free to use for press and promotion.", "press.dl": "Download (high res)",
      "contact.lbl": "Booking & requests", "contact.copy": "Copy address", "contact.copied": "Copied", "contact.time": "Berlin",
      "p.close": "Close", "foot.top": "Back to top"
    },
    de: {
      "nav.bio": "Bio", "nav.mixes": "Mixe", "nav.tracks": "Baroć Trax", "nav.tracksTag": "6 unveröffentlicht", "nav.projects": "Projekte", "nav.media": "Fotos & Videos", "nav.contact": "Kontakt", "nav.menu": "Menü", "nav.close": "Schließen",
      "side.role": "DJ & Produzent",
      "intro.1": "Hey, ich bin Baroć, in Berlin als", "intro.2": "DJ", "intro.3": "Produzent",
      "intro.4": "Deep, Minimal & Dreamy House, meistens auf Vinyl.", "intro.5": "Verwurzelt in der Levante, geprägt von Istanbul.",
      "vinyl.hint": "antippen für einen Track", "vinyl.lbl": "Baroć empfiehlt", "vinyl.listen": "Anhören", "vinyl.next": "noch einer", "vinyl.aria": "Platte: Song-Empfehlung",
      "bio.lbl": "Bio",
      "bio.short": "Baroć ist ein DJ und Produzent aus Berlin, mit Wurzeln in der Levante und einem musikalischen Hintergrund, den Istanbuls Underground-Szene geprägt hat. Sein Sound verbindet klassischen und zeitgenössischen House mit warmen Grooves, Dub-Einflüssen und verträumten Texturen. Seine Auswahl reicht bis ins Downtempo und schöpft aus vielen Genres und Stimmungen. Zwei Dinge leiten ihn: gute Zutaten und ein Gespür dafür, was der Moment verlangt.",
      "mixes.title": "Aktuelle Mixe", "mixes.more": "Mehr Mixe", "mixes.less": "Weniger zeigen", "mixes.play": "Abspielen", "mixes.soon": "Link folgt", "mixes.note": "Die Player laden erst, wenn du auf Play drückst.",
      "tracks.lbl": "Unveröffentlicht — Katalog", "tracks.title": "Baroć Trax",
      "tracks.text": "Sechs unveröffentlichte Produktionen. Drück bei jedem auf Play.",
      "tracks.idle": "Track auswählen", "tracks.playing": "Läuft gerade", "tracks.soon": "Audio folgt", "tracks.released": "Veröffentlicht", "tracks.bandcamp": "Auf Bandcamp anhören", "tracks.vol": "Lautstärke", "tracks.note": "Labels: private Streams und WAVs auf Anfrage.",
      "int.lbl": "Projekte", "int.h": "Falls du neugierig bist, was ich gemacht habe oder gerade mache…", "int.go": "Weiterscrollen", "int.skip": "Weiter zu Fotos & Videos",
      "now.lbl": "Jetzt — Berlin", "now.lblPast": "Reihe · Berlin", "now.roleL": "Rolle", "now.role": "Creator & Producer", "now.curator": "Kuration",
      "now.text": "Eine Reihe, die ich in Berlin ins Leben gerufen habe und produziere: eine Mini-Ausstellung und eine Listening Session an einem Abend. Die erste Ausgabe fand am 15. Dezember statt, mit neun Artists und 70⁠–⁠80 Gästen.",
      "now.exhibition": "Ausstellung", "now.djs": "DJs", "now.date": "Datum", "now.rsvp": "Auf Luma anmelden", "now.venue": "Ort", "now.guest": "Überraschungsgast", "now.tg": "Zur Telegram-Gruppe",
      "now.in": "In {n} Tagen", "now.tomorrow": "Morgen", "now.today": "Heute Abend", "now.past": "Vergangene Ausgabe",
      "kof.sub": "Gründer / Creative Director · Istanbul",
      "kof.intro": "Eine unabhängige Plattform für elektronische Musik, die ich mit meinem Team in Istanbul aufgebaut habe. Vier Jahre lang haben wir die elektronische Musik der Stadt archiviert, ihre Artists unterstützt und der Szene einen Safe Space geboten. Jedes Set ging online, frei für alle.",
      "kof.watch": "Ansehen", "kof.hl": "Für die Szene", "kof.yt": "YouTube-Archiv", "kof.view": "Abspielen",
      "pv.title": "Pressevideos", "pv.note": "Tippe auf ein Video, um es abzuspielen. Frei für Presse und Promotion.", "pv.soon": "Video folgt",
      "press.title": "Pressefotos", "press.kit": "Pressekit (PDF)", "press.note": "Tippe auf ein Foto für die volle Größe. Frei für Presse und Promotion.", "press.dl": "Herunterladen (hohe Auflösung)",
      "contact.lbl": "Booking & Anfragen", "contact.copy": "Adresse kopieren", "contact.copied": "Kopiert", "contact.time": "Berlin",
      "p.close": "Schließen", "foot.top": "Nach oben"
    }
  }
};
