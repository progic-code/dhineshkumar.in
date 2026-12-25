import type {
  EventItem,
  InitiativeItem,
  MediaItem,
  PressItem,
  SiteProfile,
} from "./types";

export const SEED_VERSION = "2.2-gh-pages-base";

const BASE = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

function assetUrl(rel: string) {
  return `${BASE}${rel.replace(/^\/+/, "")}`;
}

export const DEFAULT_PROFILE: SiteProfile = {
  name: "C. Dhinesh Kumar",
  nameTa: "C. தினேஷ்குமார்",
  qualification: "MBA",
  title: "State Secretary – Prachara Pirivu (Campaign Wing)",
  titleTa: "மாநிலச் செயலாளர் – பிரச்சாரப் பிரிவு",
  party: "Bharatiya Janata Party (BJP), Tamil Nadu",
  partyTa: "பாரதிய ஜனதா கட்சி, தமிழ்நாடு",
  constituency: "Tindivanam, Villupuram District, Tamil Nadu",
  constituencyTa: "திண்டிவனம், விழுப்புரம் மாவட்டம், தமிழ்நாடு",
  tagline:
    "Rising from Booth No. 78 to State leadership — advocating for citizens through petitions, grassroots protests, and High Court legal action.",
  taglineTa:
    "பூத் எண் 78-இல் தொடங்கி மாநிலப் பொறுப்பு வரை — மனுக்கள், மக்கள் போராட்டங்கள் மற்றும் உயர் நீதிமன்ற வழக்குகள் மூலம் தொடர்ந்து பொதுமக்களுக்காக செயல்பட்டு வருகிறார்.",
  shortBio:
    "Tindivanam-based BJP leader progressing from Booth President (BLA-2) through Mandal, Town, District, and State responsibilities, committed to civic infrastructure, youth empowerment, and last-mile public service.",
  shortBioTa:
    "திண்டிவனத்தைச் சேர்ந்த C. தினேஷ்குமார் பூத் நிலையில் தொடங்கி மண்டல், நகர, மாவட்ட, மாநிலப் பொறுப்புகள் வரை பாரதிய ஜனதா கட்சியில் பணியாற்றி வருகிறார்.",
  fullBio:
    "C. Dhinesh Kumar, MBA, hails from Tindivanam in Villupuram District, Tamil Nadu. He began his public life at the grassroots as Booth President / BLA-2 (Booth No. 78, Tindivanam) and rose through Mandal, Town, and District responsibilities to serve at the State level as State Secretary – Youth Wing (Yuva Morcha) and currently State Secretary – Prachara Pirivu (Campaign Wing), BJP Tamil Nadu.\n\nAcross local civic priorities — including Tindivanam's underground drainage project, road safety, flyover renovation standards, and the new bus stand — he has pursued measurable outcomes through formal Collector/Sub-Collector petitions, peaceful public protests, and High Court litigation (including Madras High Court W.P. No. 14391/2024).\n\nBeyond party organization, he serves as Founder of Bharat Youths Foundation and Proprietor of Mayilvahanan Properties (Construction & Real Estate).",
  fullBioTa:
    "திண்டிவனத்தைச் சேர்ந்த C. தினேஷ்குமார், MBA பூத் நிலையில் (பூத் எண் 78, BLA-2) தொடங்கி மண்டல், நகர, மாவட்ட, மாநிலப் பொறுப்புகள் வரை பாரதிய ஜனதா கட்சியில் பணியாற்றி வருகிறார். தமிழக பாஜகவின் மாநிலச் செயலாளராக (இளைஞர் அணி – யுவ மோர்ச்சா மற்றும் தற்போது பிரச்சாரப் பிரிவு) பொறுப்பு வகித்துள்ளார்.\n\nபாதாள சாக்கடைத் திட்டம், சாலை, மேம்பாலப் பணியில் பொதுமக்கள் பாதுகாப்பு, புதிய பேருந்து நிலையம் போன்ற உள்ளூர் பிரச்சனைகளுக்காக மனு, ஆர்ப்பாட்டம், சென்னை உயர் நீதிமன்ற வழக்கு (W.P. No. 14391/2024 உட்பட) ஆகிய வழிகளில் செயல்பட்டுள்ளார்.\n\nகட்சிப் பணிகளுக்கு அப்பாற்பட்டு Bharat Youths Foundation அறக்கட்டளையின் நிறுவனராகவும், மயில்வாகனன் பிராப்பர்ட்டீஸ் (கட்டுமானம், ரியல் எஸ்டேட்) உரிமையாளராகவும் செயல்பட்டு வருகிறார்.",
  quote:
    "True grassroots leadership means standing with citizens — from a petition at the Collector's office to justice in the High Court.",
  quoteTa:
    "ஆட்சியர் அலுவலகத்தில் மனு அளிப்பதில் தொடங்கி உயர் நீதிமன்றத்தில் நீதி பெறுவது வரை, ஒவ்வொரு கட்டத்திலும் மக்களுடன் நிற்பதே உண்மையான மக்கள் தலைமை.",
  heroImageUrl: assetUrl("images/profile/portrait-hero.jpg"),
  avatarImageUrl: assetUrl("images/profile/portrait-avatar.jpg"),
  email: "shridhineshkumar@gmail.com",
  phone: "+91 98846 37555",
  whatsapp: "+91 98846 37555",
  officeAddress: "Tindivanam, Villupuram District, Tamil Nadu",
  officeAddressTa: "திண்டிவனம், விழுப்புரம் மாவட்டம், தமிழ்நாடு",
  officeHours: "Contact via phone / WhatsApp for appointments",
  officeHoursTa: "நேரலை சந்திப்புகளுக்கு தொலைபேசி / WhatsApp மூலம் தொடர்பு கொள்ளவும்",
  mapEmbedUrl: "",
  social: {
    twitter: "",
    facebook: "",
    instagram: "",
    youtube: "",
  },
  stats: [
    { label: "Party Leadership Levels", labelTa: "கட்சிப் பொறுப்பு நிலைகள்", value: 6, suffix: "" },
    { label: "Eye Donation Pledges", labelTa: "கண்தானம் அளித்தோர்", value: 73, suffix: "" },
    { label: "Major Civic & Legal Wins", labelTa: "முக்கிய மக்கள் பணிகள்", value: 4, suffix: "+" },
    { label: "Roadmap Focus Areas", labelTa: "எதிர்காலத் திட்டங்கள்", value: 6, suffix: "" },
  ],
  timeline: [
    {
      year: "Booth Level",
      yearTa: "பூத் நிலை",
      role: "Booth President / BLA-2 — Booth No. 78, Tindivanam",
      roleTa: "பூத் தலைவர் / BLA-2 — பூத் எண் 78, திண்டிவனம்",
      description:
        "Started grassroots political organization at the booth level in Tindivanam, building voter connect and local volunteer networks.",
      descriptionTa:
        "திண்டிவனம் பூத் எண் 78-இல் பூத் தலைவர் / BLA-2 பொறுப்பில் அடிமட்ட அரசியல் மற்றும் மக்கள் தொடர்புப் பணிகளைத் தொடங்கினார்.",
    },
    {
      year: "Mandal Level",
      yearTa: "மண்டல் நிலை",
      role: "General Secretary, Vice President & Secretary — Tindivanam Mandal",
      roleTa: "பொதுச் செயலாளர், துணைத் தலைவர், செயலாளர் — திண்டிவனம் மண்டல்",
      description:
        "Held progressive organizational responsibilities coordinating ward-level outreach, party workers, and civic petitions across Tindivanam Mandal.",
      descriptionTa:
        "திண்டிவனம் மண்டல் அளவில் செயலாளர், துணைத் தலைவர் மற்றும் பொதுச் செயலாளராகக் கட்சிப் பணிகள் மற்றும் மக்கள் கோரிக்கைகளை ஒருங்கிணைத்தார்.",
    },
    {
      year: "Town Level",
      yearTa: "நகர நிலை",
      role: "Town President — Tindivanam Town",
      roleTa: "தலைவர் — திண்டிவனம் நகரம்",
      description:
        "Led Tindivanam Town BJP initiatives including bus stand petitions, street-corner Central scheme awareness campaigns, and local civic agitations.",
      descriptionTa:
        "திண்டிவனம் நகரத் தலைவராகப் பேருந்து நிலையம், மத்திய அரசுத் திட்ட தெருமுனைப் பிரச்சாரம் மற்றும் உள்ளூர் கோரிக்கைப் போராட்டங்களை வழிநடத்தினார்.",
    },
    {
      year: "District Level",
      yearTa: "மாவட்ட நிலை",
      role: "District Executive Committee Member — Villupuram",
      roleTa: "மாவட்ட செயற்குழு உறுப்பினர் — விழுப்புரம்",
      description:
        "Contributed to district strategy, booth coordination, and joint representations to the Villupuram District Collector on civic safety and welfare.",
      descriptionTa:
        "விழுப்புரம் மாவட்ட செயற்குழு உறுப்பினராக மாவட்டக் கட்டமைப்பு, கூட்டங்கள் மற்றும் ஆட்சியர் அலுவலக மனுப் பணிகளில் பங்கேற்றார்.",
    },
    {
      year: "State Level",
      yearTa: "மாநில நிலை",
      role: "State Secretary — Youth Wing (Yuva Morcha)",
      roleTa: "மாநிலச் செயலாளர் — இளைஞர் அணி (யுவ மோர்ச்சா)",
      description:
        "Mobilized youth across Tamil Nadu through organizational executive meets, blood & eye donation drives, and issue-based public protests.",
      descriptionTa:
        "மாநில இளைஞர் அணிச் செயலாளராக மாவட்டக் கூட்டங்கள், இரத்ததான மற்றும் கண்தான முகாம்கள் மற்றும் இளைஞர் போராட்டங்களை முன்னெடுத்தார்.",
    },
    {
      year: "Current · State Level",
      yearTa: "தற்போது · மாநில நிலை",
      role: "State Secretary — Prachara Pirivu (Campaign Wing), TN BJP",
      roleTa: "மாநிலச் செயலாளர் — பிரச்சாரப் பிரிவு, தமிழக பாஜக",
      description:
        "Driving statewide outreach communication, public campaign coordination, and sustained constituency service anchored in Tindivanam.",
      descriptionTa:
        "தமிழக பாஜகவின் பிரச்சாரப் பிரிவு மாநிலச் செயலாளராகக் கட்சிப் பிரச்சாரம் மற்றும் மக்கள் பணி ஒருங்கிணைப்பை முன்னெடுத்து வருகிறார்.",
    },
  ],
  organizations: [
    {
      role: "Founder",
      roleTa: "நிறுவனர்",
      name: "Bharat Youths Foundation",
      nameTa: "Bharat Youths Foundation",
      description:
        "Community service trust supporting youth outreach, blood & eye donation initiatives, and local welfare activities.",
      descriptionTa:
        "இளைஞர் மேம்பாடு, இரத்ததானம், கண்தானம் மற்றும் சமூக சேவை நடவடிக்கைகளை முன்னெடுக்கும் அறக்கட்டளை.",
    },
    {
      role: "Proprietor",
      roleTa: "உரிமையாளர்",
      name: "Mayilvahanan Properties",
      nameTa: "மயில்வாகனன் பிராப்பர்ட்டீஸ்",
      description: "Construction and real estate enterprise based in Tindivanam.",
      descriptionTa: "கட்டுமானம் மற்றும் ரியல் எஸ்டேட் நிறுவனம்.",
    },
  ],
  futurePlans: [
    {
      title: "Branch Membership Camps",
      titleTa: "கிளைகளில் உறுப்பினர் சேர்க்கை முகாம்",
      description:
        "Conduct systematic BJP membership enrollment camps across every local branch and booth.",
      descriptionTa:
        "ஒவ்வொரு கிளையிலும் தொடர்ந்து புதிய உறுப்பினர் சேர்க்கை முகாம்கள் நடத்துதல்.",
    },
    {
      title: "Office-Bearer Identity Kits",
      titleTa: "நிர்வாகிகளுக்கு அடையாள அட்டை, விசிட்டிங் கார்டு, லெட்டர்பேட்",
      description:
        "Provide official ID cards, visiting cards, and letterheads to strengthen grassroots office-bearers.",
      descriptionTa:
        "கட்சி நிர்வாகிகளின் களப் பணிக்கு அடையாள அட்டை, விசிட்டிங் கார்டு மற்றும் லெட்டர்பேட் வழங்குதல்.",
    },
    {
      title: "Branch WhatsApp Groups & Meetings",
      titleTa: "கிளைதோறும் WhatsApp குழு மற்றும் கிளைக் கூட்டங்கள்",
      description:
        "Establish active WhatsApp coordination groups and regular review meetings in every branch.",
      descriptionTa:
        "அனைத்து கிளைகளிலும் WhatsApp குழுக்கள் மற்றும் வழக்கமான கிளைக் கூட்டங்கள் நடத்துதல்.",
    },
    {
      title: "Central Scheme Last-Mile Delivery",
      titleTa: "மத்திய அரசுத் திட்டங்களின் பயனை மக்களிடம் சேர்த்தல்",
      description:
        "Ensure eligible families understand and receive full benefits of Central Government welfare schemes.",
      descriptionTa:
        "மத்திய அரசின் நலத்திட்டங்களின் பயன்கள் தகுதியான அனைத்து மக்களையும் சென்றடையச் செய்தல்.",
    },
    {
      title: "Branch-Wise Civic Issue Resolution",
      titleTa: "கிளைவாரியாகப் பொதுப் பிரச்சனைகளைக் கண்டறிந்து தீர்வு காணுதல்",
      description:
        "Identify neighborhood infrastructure and civic grievances early and pursue timely resolution.",
      descriptionTa:
        "ஒவ்வொரு கிளைப் பகுதியிலும் உள்ள பொதுப் பிரச்சனைகளைக் கண்டறிந்து தீர்வு காணுதல்.",
    },
    {
      title: "Building Elected Representatives",
      titleTa: "கட்சி நிர்வாகிகளை மக்கள் பிரதிநிதிகளாக உருவாக்குதல்",
      description:
        "Mentor and prepare dedicated party office-bearers to become credible elected public representatives.",
      descriptionTa:
        "அர்ப்பணிப்புள்ள கட்சி நிர்வாகிகளைத் தகுதியான மக்கள் பிரதிநிதிகளாக உருவாக்குதல்.",
    },
  ],
};

export const SEED_MEDIA_ITEMS: MediaItem[] = [
  // SENIOR LEADERS
  {
    id: "m-lead-1",
    title: "Meeting with BJP TN State President K. Annamalai",
    titleTa: "தமிழக பாஜக தலைவர் திரு. K. அண்ணாமலை அவர்களுடன் சந்திப்பு",
    description:
      "Organizational review and coordination meeting at the party office alongside senior state and district colleagues.",
    descriptionTa:
      "கட்சிக் கட்டமைப்பு மற்றும் களப் பணிகள் குறித்து மாநிலத் தலைவருடன் நடைபெற்ற ஆலோசனைச் சந்திப்பு.",
    imageUrl: assetUrl("images/profile/leader-annamalai.jpg"),
    category: "Senior Leaders",
    kind: "both",
    date: "",
    location: "Tamil Nadu",
    locationTa: "தமிழ்நாடு",
    featured: true,
    createdAt: 1735000000000,
  },
  {
    id: "m-lead-2",
    title: "With Dr. Tamilisai Soundararajan",
    titleTa: "டாக்டர் தமிழிசை சௌந்தரராஜன் அவர்களுடன்",
    description:
      "Warm interaction with senior BJP leader Dr. Tamilisai Soundararajan discussing public outreach and regional development.",
    descriptionTa:
      "மூத்த பாஜக தலைவர் டாக்டர் தமிழிசை சௌந்தரராஜன் அவர்களுடன் மரியாதை நிமித்தமான சந்திப்பு.",
    imageUrl: assetUrl("images/profile/leader-tamilisai.jpg"),
    category: "Senior Leaders",
    kind: "both",
    date: "",
    location: "Tamil Nadu",
    locationTa: "தமிழ்நாடு",
    featured: true,
    createdAt: 1734900000000,
  },
  {
    id: "m-lead-3",
    title: "With BJYM National President Tejasvi Surya",
    titleTa: "இளைஞர் அணி தேசியத் தலைவர் தேஜஸ்வி சூர்யா அவர்களுடன்",
    description:
      "Joined BJYM National President Tejasvi Surya during election campaign outreach in Tamil Nadu.",
    descriptionTa:
      "தமிழகத் தேர்தல் பிரச்சாரத்தின்போது பாஜக இளைஞர் அணி தேசியத் தலைவர் தேஜஸ்வி சூர்யா அவர்களுடன் பங்கேற்பு.",
    imageUrl: assetUrl("images/profile/leader-tejasvi-surya.jpg"),
    category: "Senior Leaders",
    kind: "both",
    date: "",
    location: "Tamil Nadu",
    locationTa: "தமிழ்நாடு",
    featured: true,
    createdAt: 1734800000000,
  },
  {
    id: "m-lead-4",
    title: "Party Office Delegation with K. Annamalai",
    titleTa: "மாநிலத் தலைவருடன் நிர்வாகிகள் குழு சந்திப்பு",
    description:
      "Group meeting of Tindivanam and Villupuram youth wing office-bearers with State leadership.",
    descriptionTa:
      "திண்டிவனம் மற்றும் விழுப்புரம் நிர்வாகிகளுடன் மாநிலத் தலைமையின் ஆலோசனைச் சந்திப்பு.",
    imageUrl: assetUrl("images/profile/leader-annamalai-team.jpg"),
    category: "Senior Leaders",
    kind: "gallery",
    date: "",
    location: "Tamil Nadu",
    locationTa: "தமிழ்நாடு",
    featured: false,
    createdAt: 1734700000000,
  },
  {
    id: "m-lead-5",
    title: "Greeting Senior BJP Leadership",
    titleTa: "மூத்த பாஜக தலைவர்களுக்கு மரியாதை",
    description:
      "Presenting a floral bouquet and briefing senior party leadership on local organizational progress.",
    descriptionTa:
      "உள்ளூர் கட்சிப் பணிகள் குறித்து மூத்த தலைவரிடம் விளக்கமளித்து வாழ்த்துப் பெற்ற தருணம்.",
    imageUrl: assetUrl("images/profile/leader-senior-greeting.jpg"),
    category: "Senior Leaders",
    kind: "gallery",
    date: "",
    location: "Tamil Nadu",
    locationTa: "தமிழ்நாடு",
    featured: false,
    createdAt: 1734600000000,
  },
  {
    id: "m-lead-6",
    title: "Consultation with Senior Party Leaders",
    titleTa: "மூத்த தலைவர்களுடன் கள ஆலோசனை",
    description:
      "Closed-door discussion with senior state leaders on upcoming campaign strategy and booth readiness.",
    descriptionTa:
      "பிரச்சாரத் திட்டங்கள் மற்றும் பூத் வலுப்படுத்தல் குறித்து மூத்த தலைவர்களுடன் நடைபெற்ற ஆலோசனை.",
    imageUrl: assetUrl("images/profile/leader-senior-meet.jpg"),
    category: "Senior Leaders",
    kind: "gallery",
    date: "",
    location: "Tamil Nadu",
    locationTa: "தமிழ்நாடு",
    featured: false,
    createdAt: 1734500000000,
  },

  // HIGH COURT & CIVIC WORK (COMMUNITY WORK)
  {
    id: "m-civic-1",
    title: "Madras High Court Order — W.P. No. 14391/2024",
    titleTa: "சென்னை உயர் நீதிமன்ற உத்தரவு — W.P. No. 14391/2024",
    description:
      "Official High Court order dated 29.05.2024 directing the Tindivanam Municipal Commissioner to consider the petitioner's representation on the underground drainage project and pass orders within four weeks.",
    descriptionTa:
      "திண்டிவனம் பாதாள சாக்கடைத் திட்டப் பொதுநல வழக்கில் மனுதாரரின் கோரிக்கையைப் பரிசீலித்து 4 வாரங்களில் உத்தரவு பிறப்பிக்க நகராட்சி ஆணையருக்கு 29.05.2024 அன்று சென்னை உயர் நீதிமன்றம் உத்தரவிட்ட நகல்.",
    imageUrl: assetUrl("images/profile/legal-hc-order.jpg"),
    category: "Community Work",
    kind: "both",
    date: "2024-05-29",
    location: "Madras High Court / Tindivanam",
    locationTa: "சென்னை உயர் நீதிமன்றம் / திண்டிவனம்",
    featured: false,
    createdAt: 1716940800000,
  },
  {
    id: "m-civic-2",
    title: "Drainage Petition to Tindivanam Sub-Collector",
    titleTa: "பாதாள சாக்கடைத் திட்டம் குறித்து சார் ஆட்சியரிடம் மனு",
    description:
      "Submitted formal representation to the Tindivanam Sub-Collector seeking urgent completion of underground drainage works to prevent recurring accidents and disruption.",
    descriptionTa:
      "திண்டிவனம் நகரில் பாதாள சாக்கடைப் பணிகளை விரைவாக முடிக்கக் கோரி சார் ஆட்சியரிடம் மனு அளித்த நிகழ்வு.",
    imageUrl: assetUrl("images/profile/civic-subcollector-petition.jpg"),
    category: "Community Work",
    kind: "gallery",
    date: "",
    location: "Tindivanam",
    locationTa: "திண்டிவனம்",
    featured: false,
    createdAt: 1715000000000,
  },
  {
    id: "m-civic-3",
    title: "Road Renovation Petition to Villupuram Collector",
    titleTa: "சாலைகள் புதுப்பிக்கக் கோரி மாவட்ட ஆட்சியரிடம் மனு",
    description:
      "Petitioned the Villupuram District Collector to cancel stalled contracts and expedite proper road restoration across Tindivanam.",
    descriptionTa:
      "திண்டிவனம் நகரில் சாலைகளைப் புதுப்பித்து பாதுகாப்பான போக்குவரத்தை உறுதி செய்ய விழுப்புரம் மாவட்ட ஆட்சியரிடம் மனு அளித்தது.",
    imageUrl: assetUrl("images/profile/civic-collector-roads.jpg"),
    category: "Community Work",
    kind: "gallery",
    date: "",
    location: "Villupuram",
    locationTa: "விழுப்புரம்",
    featured: false,
    createdAt: 1714900000000,
  },
  {
    id: "m-civic-4",
    title: "Tindivanam New Bus Stand Government Order",
    titleTa: "திண்டிவனம் புதிய பேருந்து நிலைய அரசாணை",
    description:
      "Following sustained petitions (dating back to July 2021) and public pressure, the Tamil Nadu Government issued a G.O. approving a new bus stand for Tindivanam.",
    descriptionTa:
      "தொடர் மனுக்கள் மற்றும் கட்சியின் போராட்டங்களைத் தொடர்ந்து திண்டிவனத்தில் புதிய பேருந்து நிலையம் அமைக்க அரசாணை வெளியானது.",
    imageUrl: assetUrl("images/profile/civic-bus-stand-go.jpg"),
    category: "Community Work",
    kind: "highlight",
    date: "",
    location: "Tindivanam",
    locationTa: "திண்டிவனம்",
    featured: false,
    createdAt: 1714000000000,
  },
  {
    id: "m-civic-5",
    title: "Eye Donation Pledge — 73 Donors (15.09.2023)",
    titleTa: "73 பேர் கண்தானம் அளிக்கும் நிகழ்ச்சி (15.09.2023)",
    description:
      "Organized an eye donation pledge event where 73 citizens committed to donate their eyes as part of PM Narendra Modi's 73rd birthday Seva initiatives.",
    descriptionTa:
      "பாரதப் பிரதமர் நரேந்திர மோடி அவர்களின் 73வது பிறந்தநாளை முன்னிட்டு 73 நபர்கள் கண்தானம் அளிக்கும் சேவை நிகழ்ச்சி நடைபெற்றது.",
    imageUrl: assetUrl("images/profile/service-eye-donation.jpg"),
    category: "Community Work",
    kind: "both",
    date: "2023-09-15",
    location: "Tindivanam",
    locationTa: "திண்டிவனம்",
    featured: false,
    createdAt: 1694736000000,
  },
  {
    id: "m-civic-6",
    title: "Community Blood Donation Camp (17.09.2022)",
    titleTa: "இரத்ததான முகாம் (17.09.2022)",
    description:
      "Youth Wing blood donation camp organized on Municipal Office Road, Tindivanam, with active participation from local volunteers and medical staff.",
    descriptionTa:
      "திண்டிவனம் நகராட்சி அலுவலகச் சாலையில் இளைஞர் அணி சார்பில் நடைபெற்ற இரத்ததான முகாம்.",
    imageUrl: assetUrl("images/profile/service-blood-camp.jpg"),
    category: "Community Work",
    kind: "both",
    date: "2022-09-17",
    location: "Tindivanam",
    locationTa: "திண்டிவனம்",
    featured: false,
    createdAt: 1663372800000,
  },
  {
    id: "m-civic-7",
    title: "Blood Donation Camp Volunteers & Team",
    titleTa: "இரத்ததான முகாம் தன்னார்வலர்கள் குழு",
    description:
      "Group photograph of party workers and volunteers who coordinated donor registration and hospital support.",
    descriptionTa:
      "இரத்ததான முகாமை ஒருங்கிணைத்த கட்சி நிர்வாகிகள் மற்றும் தன்னார்வலர்களின் குழுப் புகைப்படம்.",
    imageUrl: assetUrl("images/profile/service-blood-team.jpg"),
    category: "Community Work",
    kind: "gallery",
    date: "2022-09-17",
    location: "Tindivanam",
    locationTa: "திண்டிவனம்",
    featured: false,
    createdAt: 1663372700000,
  },
  {
    id: "m-civic-8",
    title: "Pongal Festival — Bullock Cart Celebration",
    titleTa: "பொங்கல் விழா — மாட்டுவண்டி ஊர்வலம்",
    description:
      "Celebrating Tamil harvest festival Pongal with local residents and traditional bullock cart procession.",
    descriptionTa:
      "உள்ளூர் மக்களுடன் பாரம்பரிய மாட்டுவண்டியில் கரும்புடன் கொண்டாடப்பட்ட பொங்கல் விழா.",
    imageUrl: assetUrl("images/profile/service-pongal-cart.jpg"),
    category: "Community Work",
    kind: "gallery",
    date: "",
    location: "Tindivanam",
    locationTa: "திண்டிவனம்",
    featured: false,
    createdAt: 1673740800000,
  },
  {
    id: "m-civic-9",
    title: "Pongal Celebration with Residents",
    titleTa: "மக்களுடன் பொங்கல் விழா கொண்டாட்டம்",
    description:
      "Traditional Pongal pot cooking ceremony alongside community members and party workers.",
    descriptionTa:
      "கட்சி நிர்வாகிகள் மற்றும் பொதுமக்களுடன் பாரம்பரிய முறைப்படி பொங்கல் வைத்துக் கொண்டாடிய நிகழ்வு.",
    imageUrl: assetUrl("images/profile/service-pongal-pot.jpg"),
    category: "Community Work",
    kind: "gallery",
    date: "",
    location: "Tindivanam",
    locationTa: "திண்டிவனம்",
    featured: false,
    createdAt: 1673740700000,
  },

  // PROTESTS
  {
    id: "m-prot-1",
    title: "Flyover Public Safety Protest (July 2023)",
    titleTa: "மேம்பாலப் பணியில் பொதுமக்கள் பாதுகாப்பு போராட்டம் (ஜூலை 2023)",
    description:
      "Opposed flyover renovation carried out without public safety barriers or precautions, leading to work being halted until safety measures were addressed.",
    descriptionTa:
      "பாதுகாப்பு ஏற்பாடின்றி நடைபெற்ற மேம்பாலச் சீரமைப்புப் பணிக்கு எதிர்ப்புத் தெரிவித்ததால் பணி நிறுத்தப்பட்டது (ஜூலை 2023).",
    imageUrl: assetUrl("images/profile/civic-flyover-argument.jpg"),
    category: "Protests",
    kind: "both",
    date: "2023-07-11",
    location: "Tindivanam Flyover",
    locationTa: "திண்டிவனம் மேம்பாலம்",
    featured: false,
    createdAt: 1689033600000,
  },
  {
    id: "m-prot-2",
    title: "Protest for Justice — Vishnupathi Family",
    titleTa: "மின் விபத்தில் உயிரிழந்த இளைஞர் குடும்பத்திற்கு நீதி கோரி ஆர்ப்பாட்டம்",
    description:
      "Condemnation protest demanding accountability and compensation for the family of Siruvalai Vishnupathi following an electrocution tragedy — culminating in a ₹5 lakh High Court-ordered payout.",
    descriptionTa:
      "சிறுவாலை விஷ்ணுபதி குடும்பத்திற்கு நீதி மற்றும் ரூ.5 லட்சம் இழப்பீடு கோரி நடைபெற்ற ஆர்ப்பாட்டம்.",
    imageUrl: assetUrl("images/profile/protest-justice-banner.jpg"),
    category: "Protests",
    kind: "both",
    date: "",
    location: "Villupuram / Tindivanam",
    locationTa: "விழுப்புரம் / திண்டிவனம்",
    featured: false,
    createdAt: 1690000000000,
  },
  {
    id: "m-prot-3",
    title: "Demonstration Outside Municipal Office",
    titleTa: "நகராட்சி அலுவலகம் முன்பு கண்டன ஆர்ப்பாட்டம்",
    description:
      "Joined party workers demanding justice in the sanitation worker death case and accountability from local civic authorities.",
    descriptionTa:
      "துப்புரவுப் பணியாளர் மரணத்திற்கு நீதி கேட்டு நகராட்சி அலுவலகம் முன்பு நடைபெற்ற கண்டன ஆர்ப்பாட்டம்.",
    imageUrl: assetUrl("images/profile/protest-municipal-office.jpg"),
    category: "Protests",
    kind: "gallery",
    date: "",
    location: "Tindivanam Municipal Office",
    locationTa: "திண்டிவனம் நகராட்சி அலுவலகம்",
    featured: false,
    createdAt: 1688500000000,
  },
  {
    id: "m-prot-4",
    title: "Youth Wing Attention-Drawing Protest",
    titleTa: "இளைஞர் அணி கவன ஈர்ப்பு ஆர்ப்பாட்டம்",
    description:
      "Led Yuva Morcha cadres raising civic and public welfare demands with a broad coalition of volunteers.",
    descriptionTa:
      "மக்கள் பிரச்சனைகளை வலியுறுத்தி இளைஞர் அணி சார்பில் நடைபெற்ற கவன ஈர்ப்பு ஆர்ப்பாட்டம்.",
    imageUrl: assetUrl("images/profile/protest-yuva-morcha.jpg"),
    category: "Protests",
    kind: "gallery",
    date: "",
    location: "Tamil Nadu",
    locationTa: "தமிழ்நாடு",
    featured: false,
    createdAt: 1688000000000,
  },
  {
    id: "m-prot-5",
    title: "Sit-In Protest & Civic Demands",
    titleTa: "மக்கள் கோரிக்கைகளை வலியுறுத்தி ஆர்ப்பாட்டம்",
    description:
      "Peaceful demonstration with party flags and cadres advocating for local civic improvements and accountability.",
    descriptionTa:
      "கட்சிக் கொடிகளுடன் தொண்டர்கள் பங்கேற்ற அமைதியான கண்டன ஆர்ப்பாட்டம்.",
    imageUrl: assetUrl("images/profile/protest-police-dharna.jpg"),
    category: "Protests",
    kind: "gallery",
    date: "",
    location: "Tindivanam",
    locationTa: "திண்டிவனம்",
    featured: false,
    createdAt: 1687500000000,
  },
  {
    id: "m-prot-6",
    title: "Addressing Cadres During Public Agitation",
    titleTa: "ஆர்ப்பாட்ட மேடையில் தொண்டர்களிடையே உரை",
    description:
      "Speaking at an open-air demonstration highlighting price rise concerns, local infrastructure gaps, and citizen rights.",
    descriptionTa:
      "விலைவாசி உயர்வு மற்றும் உள்ளூர் மக்கள் பிரச்சனைகள் குறித்து ஆர்ப்பாட்டத்தில் உரையாற்றிய நிகழ்வு.",
    imageUrl: assetUrl("images/profile/protest-stage-address.jpg"),
    category: "Protests",
    kind: "gallery",
    date: "",
    location: "Tindivanam",
    locationTa: "திண்டிவனம்",
    featured: false,
    createdAt: 1687000000000,
  },

  // RALLIES & CAMPAIGNS
  {
    id: "m-rally-1",
    title: "Mega Public Campaign Rally on Stage",
    titleTa: "மாபெரும் பிரச்சாரப் பொதுக் கூட்டம்",
    description:
      "Standing alongside senior BJP leaders on stage at a massive public campaign meeting.",
    descriptionTa:
      "மாபெரும் பிரச்சாரப் பொதுக் கூட்ட மேடையில் மூத்த தலைவர்களுடன் மக்களுக்கு வணக்கம் தெரிவித்த நிகழ்வு.",
    imageUrl: assetUrl("images/profile/rally-stage-leaders.jpg"),
    category: "Rallies",
    kind: "both",
    date: "",
    location: "Tamil Nadu",
    locationTa: "தமிழ்நாடு",
    featured: false,
    createdAt: 1705000000000,
  },
  {
    id: "m-camp-1",
    title: "Street-Corner Central Scheme Campaign",
    titleTa: "மத்திய அரசுத் திட்டங்கள் — தெருமுனைப் பிரச்சாரம்",
    description:
      "Explaining Central Government welfare schemes such as Mudra Loans and Housing for All directly to residents in Vandi Medu, Tindivanam.",
    descriptionTa:
      "திண்டிவனம் வண்டிமேடு பகுதியில் முத்ரா கடன், வீடு கட்டும் திட்டம் போன்ற மத்திய அரசின் திட்டங்களை விளக்கும் தெருமுனைப் பிரச்சாரம்.",
    imageUrl: assetUrl("images/profile/campaign-street-corner.jpg"),
    category: "Campaigns",
    kind: "both",
    date: "",
    location: "Vandi Medu, Tindivanam",
    locationTa: "வண்டிமேடு, திண்டிவனம்",
    featured: false,
    createdAt: 1704000000000,
  },
  {
    id: "m-camp-2",
    title: "Door-to-Door Ward Canvassing",
    titleTa: "வீடு வீடாக வாக்கு சேகரிப்பு",
    description:
      "Connecting directly with families and senior citizens across Tindivanam wards during election outreach.",
    descriptionTa:
      "திண்டிவனம் வார்டுகளில் வீடு வீடாகச் சென்று மக்களிடம் நலன் விசாரித்து வாக்கு சேகரித்த நிகழ்வு.",
    imageUrl: assetUrl("images/profile/campaign-door-to-door.jpg"),
    category: "Campaigns",
    kind: "gallery",
    date: "2022-02-16",
    location: "Tindivanam",
    locationTa: "திண்டிவனம்",
    featured: false,
    createdAt: 1644969600000,
  },
  {
    id: "m-camp-3",
    title: "Women's Wing Evening Campaign",
    titleTa: "மகளிரணி மாலை நேரப் பிரச்சாரம்",
    description:
      "Joint evening canvassing drive with women's wing volunteers distributing Central scheme awareness pamphlets.",
    descriptionTa:
      "மகளிரணி நிர்வாகிகளுடன் இணைந்து மத்திய அரசுத் திட்டத் துண்டுப் பிரசுரங்களை வழங்கி மேற்கொண்ட மாலைப் பிரச்சாரம்.",
    imageUrl: assetUrl("images/profile/campaign-women-wing.jpg"),
    category: "Campaigns",
    kind: "gallery",
    date: "",
    location: "Tindivanam",
    locationTa: "திண்டிவனம்",
    featured: false,
    createdAt: 1644900000000,
  },
  {
    id: "m-camp-4",
    title: "Evening Torchlight & Street Rally",
    titleTa: "இரவு நேரத் தேர்தல் பிரச்சாரப் பேரணி",
    description:
      "High-energy evening street rally mobilizing local residents and youth volunteers.",
    descriptionTa:
      "இளைஞர்கள் மற்றும் பொதுமக்கள் திரளாகப் பங்கேற்ற இரவு நேரத் தேர்தல் பிரச்சாரப் பேரணி.",
    imageUrl: assetUrl("images/profile/campaign-night-rally.jpg"),
    category: "Rallies",
    kind: "gallery",
    date: "",
    location: "Tindivanam",
    locationTa: "திண்டிவனம்",
    featured: false,
    createdAt: 1644800000000,
  },
  {
    id: "m-camp-5",
    title: "Ward Campaign Walk with Cadres",
    titleTa: "தொண்டர்களுடன் வார்டு களப் பயணம்",
    description:
      "Walking through residential lanes with local coordinators during intensive constituency outreach.",
    descriptionTa:
      "கட்சி நிர்வாகிகளுடன் குடியிருப்புப் பகுதிகளில் மேற்கொண்ட நேரடிக் களப் பயணம்.",
    imageUrl: assetUrl("images/profile/campaign-ward-walk.jpg"),
    category: "Campaigns",
    kind: "gallery",
    date: "",
    location: "Tindivanam",
    locationTa: "திண்டிவனம்",
    featured: false,
    createdAt: 1644700000000,
  },
  {
    id: "m-camp-6",
    title: "Booth Office Strategy Discussion",
    titleTa: "பூத் அலுவலகத் தேர்தல் ஆலோசனைக் கூட்டம்",
    description:
      "Reviewing booth-level outreach plans with local volunteers at the campaign office.",
    descriptionTa:
      "தேர்தல் அலுவலகத்தில் பூத் நிலைப் பொறுப்பாளர்களுடன் நடைபெற்ற களப் பணி ஆலோசனைக் கூட்டம்.",
    imageUrl: assetUrl("images/profile/campaign-office-meet.jpg"),
    category: "Events",
    kind: "gallery",
    date: "",
    location: "Tindivanam",
    locationTa: "திண்டிவனம்",
    featured: false,
    createdAt: 1644600000000,
  },
  {
    id: "m-camp-7",
    title: "Alliance Volunteers Outreach Lineup",
    titleTa: "கூட்டணித் தொண்டர்களுடன் பிரச்சார அணிவகுப்பு",
    description:
      "Coordinated ward outreach featuring volunteers carrying flags and citizen awareness materials.",
    descriptionTa:
      "பல்வேறு பிரிவுத் தொண்டர்களுடன் இணைந்து மேற்கொள்ளப்பட்ட வார்டு அளவிலான பிரச்சாரம்.",
    imageUrl: assetUrl("images/profile/campaign-team-flags.jpg"),
    category: "Rallies",
    kind: "gallery",
    date: "",
    location: "Tindivanam",
    locationTa: "திண்டிவனம்",
    featured: false,
    createdAt: 1644500000000,
  },

  // PARTY MEETINGS & EVENTS
  {
    id: "m-meet-1",
    title: "Keynote Address at Party Leadership Convention",
    titleTa: "கட்சி நிர்வாகிகள் கூட்டத்தில் சிறப்புரை",
    description:
      "Addressing a packed hall of BJP office-bearers with media coverage, focusing on organizational discipline and citizen service.",
    descriptionTa:
      "ஊடகங்கள் மற்றும் கட்சி நிர்வாகிகள் முன்னிலையில் அமைப்பு வலுப்படுத்தல் மற்றும் மக்கள் சேவை குறித்து ஆற்றிய சிறப்புரை.",
    imageUrl: assetUrl("images/profile/meeting-hall-speech.jpg"),
    category: "Events",
    kind: "both",
    date: "",
    location: "Tamil Nadu",
    locationTa: "தமிழ்நாடு",
    featured: false,
    createdAt: 1734000000000,
  },
  {
    id: "m-meet-2",
    title: "Statewide Office-Bearers Assembly",
    titleTa: "மாநில நிர்வாகிகள் ஆலோசனை அரங்கு",
    description:
      "Full auditorium view of cadres and functionaries participating in the organizational briefing session.",
    descriptionTa:
      "கட்சி ஆலோசனைக் கூட்டத்தில் திரளாகப் பங்கேற்ற நிர்வாகிகள் மற்றும் தொண்டர்கள்.",
    imageUrl: assetUrl("images/profile/meeting-hall-audience.jpg"),
    category: "Events",
    kind: "gallery",
    date: "",
    location: "Tamil Nadu",
    locationTa: "தமிழ்நாடு",
    featured: false,
    createdAt: 1733900000000,
  },
  {
    id: "m-meet-3",
    title: "Tiruvallur East Youth Wing Executive Meet",
    titleTa: "திருவள்ளூர் கிழக்கு மாவட்ட இளைஞர் அணி செயற்குழுக் கூட்டம்",
    description:
      "Attended as Chief Guest in Gummidipoondi addressing Youth Wing district office-bearers as State Secretary – Yuva Morcha.",
    descriptionTa:
      "கும்மிடிப்பூண்டியில் நடைபெற்ற திருவள்ளூர் கிழக்கு மாவட்ட இளைஞர் அணி செயற்குழுக் கூட்டத்தில் சிறப்பு அழைப்பாளராகப் பங்கேற்பு.",
    imageUrl: assetUrl("images/profile/meeting-tiruvallur-yuva.jpg"),
    category: "Events",
    kind: "gallery",
    date: "",
    location: "Gummidipoondi, Tiruvallur East",
    locationTa: "கும்மிடிப்பூண்டி, திருவள்ளூர் கிழக்கு",
    featured: false,
    createdAt: 1700000000000,
  },
];

export const SEED_EVENTS: EventItem[] = [
  {
    id: "evt-eye-2023",
    title: "73-Donor Eye Donation Pledge Drive",
    titleTa: "73 பேர் கண்தானம் அளிக்கும் நிகழ்ச்சி",
    description:
      "Landmark community seva program where 73 citizens pledged eye donation marking PM Narendra Modi's 73rd birthday.",
    descriptionTa:
      "பாரதப் பிரதமர் நரேந்திர மோடி அவர்களின் 73வது பிறந்தநாளை முன்னிட்டு 73 நபர்கள் கண்தானம் அளிக்கும் சேவை நிகழ்ச்சி.",
    date: "2023-09-15",
    time: "Seva Day Event",
    timeTa: "சேவை நிகழ்வு",
    location: "Tindivanam",
    locationTa: "திண்டிவனம்",
    category: "Community Seva",
    categoryTa: "சமூக சேவை",
    status: "completed",
    imageUrl: assetUrl("images/profile/service-eye-donation.jpg"),
    createdAt: 1694736000000,
  },
  {
    id: "evt-flyover-2023",
    title: "Flyover Public Safety Intervention",
    titleTa: "மேம்பாலப் பணி பாதுகாப்புத் தலையீடு",
    description:
      "On-site protest against unsafe flyover renovation conducted without public safety precautions, resulting in work being halted.",
    descriptionTa:
      "பாதுகாப்பு ஏற்பாடின்றி நடைபெற்ற மேம்பாலச் சீரமைப்புப் பணியை நிறுத்தக் கோரி நடைபெற்ற நேரடித் தலையீடு.",
    date: "2023-07-11",
    time: "Field Intervention",
    timeTa: "களப் பணி",
    location: "Tindivanam Flyover",
    locationTa: "திண்டிவனம் மேம்பாலம்",
    category: "Public Safety",
    categoryTa: "பொதுமக்கள் பாதுகாப்பு",
    status: "completed",
    imageUrl: assetUrl("images/profile/civic-flyover-argument.jpg"),
    createdAt: 1689033600000,
  },
  {
    id: "evt-blood-2022",
    title: "Community Blood Donation Camp",
    titleTa: "இரத்ததான முகாம்",
    description:
      "Organized by BJP Youth Wing on Municipal Office Road, Tindivanam, with local doctors and community volunteers.",
    descriptionTa:
      "திண்டிவனம் நகராட்சி அலுவலகச் சாலையில் இளைஞர் அணி சார்பில் நடத்தப்பட்ட இரத்ததான முகாம்.",
    date: "2022-09-17",
    time: "Morning Drive",
    timeTa: "காலை முகாம்",
    location: "Municipal Office Road, Tindivanam",
    locationTa: "நகராட்சி அலுவலகச் சாலை, திண்டிவனம்",
    category: "Healthcare",
    categoryTa: "மருத்துவ சேவை",
    status: "completed",
    imageUrl: assetUrl("images/profile/service-blood-camp.jpg"),
    createdAt: 1663372800000,
  },
  {
    id: "evt-yuva-meet",
    title: "Tiruvallur East Youth Wing Executive Meet",
    titleTa: "திருவள்ளூர் கிழக்கு இளைஞர் அணி செயற்குழுக் கூட்டம்",
    description:
      "District Youth Wing executive committee review meeting held at Gummidipoondi featuring C. Dhinesh Kumar as Chief Guest.",
    descriptionTa:
      "கும்மிடிப்பூண்டியில் சிறப்பு அழைப்பாளராகப் பங்கேற்ற மாவட்ட இளைஞர் அணி செயற்குழுக் கூட்டம்.",
    date: "District Meet",
    time: "Executive Session",
    timeTa: "செயற்குழு அமர்வு",
    location: "Gummidipoondi, Tiruvallur East",
    locationTa: "கும்மிடிப்பூண்டி, திருவள்ளூர் கிழக்கு",
    category: "Organization",
    categoryTa: "அமைப்புக் கூட்டம்",
    status: "completed",
    imageUrl: assetUrl("images/profile/meeting-tiruvallur-yuva.jpg"),
    createdAt: 1700000000000,
  },
  {
    id: "evt-pongal",
    title: "Pongal Harvest Festival Celebration",
    titleTa: "பொங்கல் விழா கொண்டாட்டம்",
    description:
      "Traditional village Pongal celebration with bullock cart procession and community feast alongside local residents.",
    descriptionTa:
      "பாரம்பரிய மாட்டுவண்டி ஊர்வலம் மற்றும் பொங்கல் வைபவத்துடன் கொண்டாடப்பட்ட தமிழர் திருநாள்.",
    date: "Annual Festival",
    time: "Festival Morning",
    timeTa: "விழா காலை",
    location: "Tindivanam",
    locationTa: "திண்டிவனம்",
    category: "Culture",
    categoryTa: "கலாச்சாரம்",
    status: "completed",
    imageUrl: assetUrl("images/profile/service-pongal-cart.jpg"),
    createdAt: 1673740800000,
  },
];

export const SEED_PRESS: PressItem[] = [
  {
    id: "press-pil",
    title: "Madras High Court PIL on Tindivanam Underground Drainage",
    titleTa: "பாதாள சாக்கடைத் திட்டம்: உயர் நீதிமன்றத்தில் பாஜக பொதுநல வழக்கு",
    outlet: "Regional Print Press",
    outletTa: "மாவட்ட நாளிதழ்",
    summary:
      "Newspaper report detailing W.P. No. 14391/2024 filed after Collector and Sub-Collector petitions, resulting in the High Court's 4-week directive on 29.05.2024.",
    summaryTa:
      "ஆட்சியர் மற்றும் சார் ஆட்சியர் மனுக்களைத் தொடர்ந்து சென்னை உயர் நீதிமன்றத்தில் தொடரப்பட்ட W.P. No. 14391/2024 வழக்கு மற்றும் 29.05.2024 உத்தரவு குறித்த செய்தி.",
    date: "2024-05-29",
    type: "News",
    imageUrl: assetUrl("images/profile/press-drainage-pil.jpg"),
    createdAt: 1716940800000,
  },
  {
    id: "press-5lakh",
    title: "₹5 Lakh Compensation Handed to Electrocuted Youth's Family",
    titleTa: "மின்சாரம் தாக்கி இறந்த இளைஞர் பெற்றோருக்கு ரூ.5 லட்சம் இழப்பீடு",
    outlet: "Regional Print Press",
    outletTa: "மாவட்ட நாளிதழ்",
    summary:
      "Coverage of the High Court-ordered ₹5 lakh relief cheque handed over to the family of Vishnupathi (Siruvalai) after sustained protest and legal action.",
    summaryTa:
      "சிறுவாலை விஷ்ணுபதி குடும்பத்திற்கு உயர் நீதிமன்ற உத்தரவின்படி ரூ.5 லட்சம் இழப்பீட்டுக் காசோலை வழங்கப்பட்ட செய்தி.",
    date: "HC Order",
    type: "News",
    imageUrl: assetUrl("images/profile/press-compensation-5lakh.jpg"),
    createdAt: 1709000000000,
  },
  {
    id: "press-flyover",
    title: "Unsafe Flyover Renovation Halted After BJP Protest",
    titleTa: "பாதுகாப்பற்ற முறையில் நடந்த மேம்பால சீரமைப்பு பணி நிறுத்தம்",
    outlet: "Regional Print Press",
    outletTa: "மாவட்ட நாளிதழ்",
    summary:
      "Report documenting the July 2023 intervention demanding public safety measures during Tindivanam flyover repair work.",
    summaryTa:
      "பாதுகாப்பு ஏற்பாடின்றி நடைபெற்ற திண்டிவனம் மேம்பாலப் பணிகள் நிறுத்தப்பட்ட ஜூலை 2023 செய்தித் தொகுப்பு.",
    date: "2023-07-12",
    type: "News",
    imageUrl: assetUrl("images/profile/press-flyover-safety.jpg"),
    createdAt: 1689120000000,
  },
  {
    id: "press-bus-stand",
    title: "Petition Seeking New Bus Stand in Tindivanam",
    titleTa: "திண்டிவனத்தில் புதிய பேருந்து நிலையம் கோரி பாஜக மனு",
    outlet: "Regional Print Press",
    outletTa: "மாவட்ட நாளிதழ்",
    summary:
      "July 2021 coverage of the BJP petition seeking urgent construction of a new bus stand — subsequently leading to a Government Order.",
    summaryTa:
      "09.07.2021 அன்று புதிய பேருந்து நிலையம் அமைக்கக் கோரி அளிக்கப்பட்ட மனு குறித்த செய்தி.",
    date: "2021-07-09",
    type: "Press Release",
    imageUrl: assetUrl("images/profile/press-bus-stand-petition.jpg"),
    createdAt: 1625788800000,
  },
  {
    id: "press-shelter",
    title: "Demand for Passenger Bus Shelter Under Flyover",
    titleTa: "திண்டிவனத்தில் பயணிகள் நிழற்குடை கோரிக்கை மனு",
    outlet: "Regional Print Press",
    outletTa: "மாவட்ட நாளிதழ்",
    summary:
      "Press clipping highlighting the representation submitted to the District Collector requesting shaded commuter shelters for residents and students.",
    summaryTa:
      "பயணிகள் மற்றும் மாணவர்களின் நலனுக்காக நிழற்குடை அமைக்கக் கோரி மாவட்ட ஆட்சியரிடம் அளித்த மனு குறித்த செய்தி.",
    date: "Civic Demand",
    type: "News",
    imageUrl: assetUrl("images/profile/press-bus-shelter.jpg"),
    createdAt: 1680000000000,
  },
  {
    id: "press-street",
    title: "Street-Corner Campaign on Central Government Schemes",
    titleTa: "திண்டிவனத்தில் பா.ஜ.க. தெருமுனைப் பிரச்சாரம்",
    outlet: "Regional Print Press",
    outletTa: "மாவட்ட நாளிதழ்",
    summary:
      "Coverage of the Vandi Medu awareness campaign educating citizens on Mudra Loan and Housing for All schemes.",
    summaryTa:
      "முத்ரா கடன் மற்றும் அனைவருக்கும் வீடு திட்டம் குறித்து வண்டிமேடு பகுதியில் நடைபெற்ற தெருமுனைப் பிரச்சாரச் செய்தி.",
    date: "Public Outreach",
    type: "Speech",
    imageUrl: assetUrl("images/profile/press-street-corner.jpg"),
    createdAt: 1676678400000,
  },
];

export const SEED_INITIATIVES: InitiativeItem[] = [
  {
    id: "init-drainage",
    title: "Underground Drainage Project — High Court PIL",
    titleTa: "பாதாள சாக்கடைத் திட்டம் — உயர் நீதிமன்றப் பொதுநல மனு",
    category: "Legal & Civic Action",
    categoryTa: "சட்ட & மக்கள் பணி",
    summary:
      "Following petitions to the District Collector and Sub-Collector, filed Writ Petition W.P. No. 14391/2024 in the Madras High Court. On 29.05.2024, the Court directed the Tindivanam Municipal Commissioner to consider the representation and pass orders within four weeks.",
    summaryTa:
      "ஆட்சியர் மற்றும் சார் ஆட்சியரிடம் மனு அளித்ததைத் தொடர்ந்து சென்னை உயர் நீதிமன்றத்தில் வழக்கு (W.P. No. 14391/2024). மனுதாரரின் கோரிக்கையைப் பரிசீலித்து நான்கு வாரங்களில் உத்தரவு பிறப்பிக்க திண்டிவனம் நகராட்சி ஆணையருக்கு நீதிமன்றம் 29.05.2024 அன்று உத்தரவிட்டது.",
    impactMetric: "W.P. No. 14391/2024 · Order 29.05.2024",
    impactMetricTa: "W.P. No. 14391/2024 · 29.05.2024 உத்தரவு",
    status: "Completed",
    imageUrl: assetUrl("images/profile/legal-hc-order.jpg"),
    createdAt: 1716940800000,
  },
  {
    id: "init-compensation",
    title: "₹5 Lakh Relief for Electrocuted Youth's Family",
    titleTa: "மின் விபத்தில் உயிரிழந்த இளைஞர் குடும்பத்துக்கு ரூ.5 லட்சம்",
    category: "Justice & Welfare",
    categoryTa: "நீதி & நலத்திட்டம்",
    summary:
      "Led protest and legal intervention for the family of Vishnupathi (Siruvalai). Following High Court directions, the ₹5 lakh compensation cheque was formally handed over to the family.",
    summaryTa:
      "சிறுவாலை விஷ்ணுபதி குடும்பத்துக்காக ஆர்ப்பாட்டம் மற்றும் வழக்கு. உயர் நீதிமன்ற உத்தரவின்படி ரூ.5 லட்சம் இழப்பீட்டுக் காசோலை குடும்பத்திடம் வழங்கப்பட்டது.",
    impactMetric: "₹5 Lakh Compensation Secured",
    impactMetricTa: "ரூ.5 லட்சம் இழப்பீடு பெற்றுத் தரப்பட்டது",
    status: "Completed",
    imageUrl: assetUrl("images/profile/press-compensation-5lakh.jpg"),
    createdAt: 1709000000000,
  },
  {
    id: "init-bus-stand",
    title: "Tindivanam New Bus Stand",
    titleTa: "திண்டிவனம் புதிய பேருந்து நிலையம்",
    category: "Infrastructure",
    categoryTa: "உட்கட்டமைப்பு",
    summary:
      "Sustained petitions since July 2021 and continuous party advocacy led to the issuance of a Government Order approving a new bus stand for Tindivanam.",
    summaryTa:
      "மனுக்கள் மற்றும் கட்சியின் தொடர் போராட்டத்தைத் தொடர்ந்து திண்டிவனத்தில் புதிய பேருந்து நிலையம் அமைக்க அரசாணை வெளியானது.",
    impactMetric: "Government Order (G.O.) Issued",
    impactMetricTa: "அரசாணை வெளியானது",
    status: "Completed",
    imageUrl: assetUrl("images/profile/civic-bus-stand-go.jpg"),
    createdAt: 1704000000000,
  },
  {
    id: "init-flyover",
    title: "Public Safety in Flyover Renovation",
    titleTa: "மேம்பாலப் பணியில் பொதுமக்கள் பாதுகாப்பு",
    category: "Public Safety",
    categoryTa: "பொதுமக்கள் பாதுகாப்பு",
    summary:
      "Opposed ongoing flyover renovation executed without proper public safety measures; the work was halted in July 2023 pending safety compliance.",
    summaryTa:
      "பாதுகாப்பு ஏற்பாடின்றி நடந்த சீரமைப்புப் பணிக்கு எதிர்ப்புத் தெரிவித்ததால் பணி நிறுத்தப்பட்டது (ஜூலை 2023).",
    impactMetric: "Unsafe Work Halted · July 2023",
    impactMetricTa: "பணி நிறுத்தப்பட்டது · ஜூலை 2023",
    status: "Completed",
    imageUrl: assetUrl("images/profile/press-flyover-safety.jpg"),
    createdAt: 1689120000000,
  },
  {
    id: "init-demands",
    title: "Civic Demands & Public Welfare Advocacy",
    titleTa: "பிற கோரிக்கைகள் மற்றும் போராட்டங்கள்",
    category: "Civic Advocacy",
    categoryTa: "மக்கள் கோரிக்கைகள்",
    summary:
      "Consistent grassroots advocacy covering commuter bus shelters, removal of TASMAC liquor outlets, rain relief support, essential price-rise protests, and justice for a sanitation worker's death.",
    summaryTa:
      "பயணிகள் நிழற்குடை, டாஸ்மாக் கடைகள் அகற்றம், மழை நிவாரணம், விலைவாசி உயர்வு, துப்புரவுப் பணியாளர் மரணத்துக்கு நீதி உள்ளிட்ட மக்கள் கோரிக்கைகளுக்கான தொடர் போராட்டங்கள்.",
    impactMetric: "5+ Priority Civic Issues",
    impactMetricTa: "5+ முக்கிய மக்கள் கோரிக்கைகள்",
    status: "Ongoing",
    imageUrl: assetUrl("images/profile/protest-municipal-office.jpg"),
    createdAt: 1688000000000,
  },
  {
    id: "init-seva",
    title: "Blood, Eye Donation & Seva Programs",
    titleTa: "இரத்ததானம், கண்தானம் மற்றும் சேவை நிகழ்ச்சிகள்",
    category: "Community Seva",
    categoryTa: "சமூக சேவை",
    summary:
      "Regular humanitarian drives including the Blood Donation Camp (17.09.2022), 73-donor Eye Donation Pledge Drive (15.09.2023), and community Pongal celebrations.",
    summaryTa:
      "இரத்ததான முகாம் (17.09.2022), 73 பேர் கண்தானம் அளிக்கும் நிகழ்ச்சி (15.09.2023), மற்றும் பொங்கல் விழா உள்ளிட்ட சேவைப் பணிகள்.",
    impactMetric: "73 Eye Donors · Blood Camp",
    impactMetricTa: "73 கண்தான உறுதி · இரத்ததான முகாம்",
    status: "Ongoing",
    imageUrl: assetUrl("images/profile/service-eye-donation.jpg"),
    createdAt: 1694736000000,
  },
];
