export type Location = {
  slug: string;
  name: string;
  /** Name as it reads mid-sentence, when that differs ("the UAE"). */
  inText?: string;
  region: "India" | "International";
  /** Cities or districts a local campaign would target. */
  areas: string[];
  languages: string[];
  industries: string[];
};

type Row = [name: string, areas: string, languages: string, industries: string, inText?: string];

const INDIA: Row[] = [
  ["Uttar Pradesh", "Noida, Lucknow, Kanpur, Agra, Varanasi, Ghaziabad", "Hindi, English, Urdu", "leather, handicrafts, tourism, IT services"],
  ["Maharashtra", "Mumbai, Pune, Nagpur, Nashik, Thane, Chhatrapati Sambhajinagar", "Marathi, Hindi, English", "finance, entertainment, automotive, real estate"],
  ["Kerala", "Kochi, Thiruvananthapuram, Kozhikode, Thrissur, Kollam", "Malayalam, English", "tourism, Ayurveda and wellness, spices, healthcare"],
  ["Tamil Nadu", "Chennai, Coimbatore, Madurai, Tiruchirappalli, Salem, Tiruppur", "Tamil, English", "automotive, textiles, IT services, healthcare"],
  ["Rajasthan", "Jaipur, Jodhpur, Udaipur, Kota, Ajmer, Bikaner", "Hindi, Rajasthani, English", "tourism, gems and jewellery, marble, handicrafts"],
  ["Madhya Pradesh", "Indore, Bhopal, Jabalpur, Gwalior, Ujjain", "Hindi, English", "agriculture, food processing, textiles, tourism"],
  ["Gujarat", "Ahmedabad, Surat, Vadodara, Rajkot, Gandhinagar", "Gujarati, Hindi, English", "textiles, diamonds, chemicals, pharmaceuticals"],
  ["Odisha", "Bhubaneswar, Cuttack, Rourkela, Puri, Sambalpur", "Odia, Hindi, English", "steel, mining, handlooms, tourism"],
  ["Punjab", "Ludhiana, Amritsar, Jalandhar, Patiala, Mohali", "Punjabi, Hindi, English", "agriculture, hosiery, sports goods, education"],
  ["West Bengal", "Kolkata, Howrah, Siliguri, Durgapur, Asansol", "Bengali, Hindi, English", "tea, jute, leather, retail"],
  ["Delhi NCR", "New Delhi, Gurugram, Noida, Ghaziabad, Faridabad", "Hindi, English, Punjabi", "retail, IT services, real estate, education"],
];

const INTERNATIONAL: Row[] = [
  ["UAE", "Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al-Khaimah", "Arabic, English, Hindi", "real estate, tourism, logistics, finance", "the UAE"],
  ["Dubai", "Downtown Dubai, Dubai Marina, Business Bay, Deira, Jumeirah", "English, Arabic, Hindi", "real estate, hospitality, luxury retail, trade"],
  ["Australia", "Sydney, Melbourne, Brisbane, Perth, Adelaide", "English", "education, construction, healthcare, tourism"],
  ["UK", "London, Birmingham, Manchester, Leeds, Glasgow", "English", "finance, retail, education, creative services", "the UK"],
  ["Bahrain", "Manama, Muharraq, Riffa, Hamad Town, Isa Town", "Arabic, English", "banking, aluminium, tourism, retail"],
  ["Kuwait", "Kuwait City, Hawalli, Salmiya, Farwaniya, Ahmadi", "Arabic, English", "oil and gas, retail, finance, food service"],
  ["Oman", "Muscat, Salalah, Sohar, Nizwa, Sur", "Arabic, English", "oil and gas, tourism, logistics, fisheries"],
  ["Qatar", "Doha, Al Rayyan, Al Wakrah, Lusail, Al Khor", "Arabic, English", "natural gas, construction, sports events, hospitality"],
  ["Saudi Arabia", "Riyadh, Jeddah, Dammam, Makkah, Madinah", "Arabic, English", "energy, construction, retail, tourism"],
  ["Abu Dhabi", "Al Reem Island, Yas Island, Khalifa City, Al Ain, Mussafah", "Arabic, English, Hindi", "energy, finance, tourism, culture"],
  ["Doha", "West Bay, The Pearl, Msheireb, Al Sadd, Old Airport", "Arabic, English", "hospitality, real estate, finance, retail"],
  ["Riyadh", "Olaya, Al Malaz, Al Nakheel, Diriyah, Al Yasmin", "Arabic, English", "finance, construction, technology, retail"],
  ["Ras Al-Khaimah", "Al Nakheel, Al Hamra, Al Marjan Island, Khuzam, Al Jazirah Al Hamra", "Arabic, English", "tourism, ceramics, manufacturing, real estate"],
  ["Türkiye", "Istanbul, Ankara, Izmir, Bursa, Antalya", "Turkish, English", "textiles, tourism, automotive, medical travel"],
  ["Israel", "Tel Aviv, Jerusalem, Haifa, Beersheba, Netanya", "Hebrew, Arabic, English", "technology, diamonds, healthcare, agritech"],
  ["Egypt", "Cairo, Alexandria, Giza, Sharm El Sheikh, Hurghada", "Arabic, English", "tourism, textiles, real estate, agriculture"],
  ["Nepal", "Kathmandu, Pokhara, Lalitpur, Biratnagar, Bharatpur", "Nepali, English", "tourism, trekking, handicrafts, education"],
  ["Bangladesh", "Dhaka, Chattogram, Sylhet, Khulna, Rajshahi", "Bengali, English", "garments, textiles, pharmaceuticals, e-commerce"],
  ["Bhutan", "Thimphu, Paro, Phuentsholing, Punakha, Gelephu", "Dzongkha, English", "tourism, hydropower, agriculture, handicrafts"],
  ["Sri Lanka", "Colombo, Kandy, Galle, Negombo, Jaffna", "Sinhala, Tamil, English", "tea, tourism, garments, gems"],
  ["Singapore", "Orchard, Marina Bay, Jurong, Tampines, Woodlands", "English, Mandarin, Malay, Tamil", "finance, technology, logistics, retail"],
  ["Indonesia", "Jakarta, Surabaya, Bandung, Medan, Denpasar", "Indonesian, English", "e-commerce, tourism, palm oil, manufacturing"],
  ["Malaysia", "Kuala Lumpur, George Town, Johor Bahru, Ipoh, Kota Kinabalu", "Malay, English, Mandarin, Tamil", "electronics, tourism, halal food, education"],
  ["France", "Paris, Lyon, Marseille, Toulouse, Nice", "French, English", "fashion, wine and food, aerospace, tourism"],
  ["Germany", "Berlin, Munich, Hamburg, Frankfurt, Cologne", "German, English", "automotive, engineering, chemicals, trade fairs"],
  ["Italy", "Rome, Milan, Naples, Turin, Florence", "Italian, English", "fashion, furniture and design, food, tourism"],
  ["Spain", "Madrid, Barcelona, Valencia, Seville, Málaga", "Spanish, Catalan, English", "tourism, food and wine, fashion, real estate"],
];

const slugify = (name: string) =>
  name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

const toLocation =
  (region: Location["region"]) =>
  ([name, areas, languages, industries, inText]: Row): Location => ({
    slug: slugify(name),
    name,
    inText,
    region,
    areas: areas.split(", "),
    languages: languages.split(", "),
    industries: industries.split(", "),
  });

/** Every market area, in the order of the client's "Target Locations" sheet. */
export const LOCATIONS: Location[] = [
  ...INDIA.map(toLocation("India")),
  ...INTERNATIONAL.map(toLocation("International")),
];

export const getLocation = (slug: string) => LOCATIONS.find((l) => l.slug === slug);
