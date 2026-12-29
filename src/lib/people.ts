export type Person = {
  slug: string;
  name: string;
  firstName: string;
  designation: string;
  photo: string;
  banner: string;
  /** Logo in the "Company Profile" button; a folder icon is shown without one. */
  profileLogo?: string;
  favicon: string;
  phone: string;
  phoneLabel: string;
  email: string;
  yearsExperience: string;
  vcard: { file: string; n: string };
  /** Contact details encoded in the QR code. */
  qr: { name: string; title: string; email: string };
};

export const PEOPLE: Person[] = [
  {
    slug: "ashish-sharma",
    name: "Ashish Sharma",
    firstName: "Ashish",
    designation: "Managing Director",
    photo: "photo.webp",
    banner: "banner.webp",
    profileLogo: "AK-logo.jpeg",
    favicon: "AK-logo.jpeg",
    phone: "919990991391",
    phoneLabel: "+919990991391",
    email: "ashishsharma@promopact.in",
    yearsExperience: "10+",
    vcard: { file: "Ashish_Sharma_PROMOPACT.vcf", n: "Sharma;Ashish;;;" },
    qr: { name: "Ashish Sharma", title: "Managing Director", email: "ashishsharma@promopact.in" },
  },
  {
    slug: "ayush-agrawal",
    name: "Ayush Agarwal",
    firstName: "Ayush",
    designation: "Senior Sales Manager",
    photo: "photo.webp",
    banner: "banner.webp",
    favicon: "ak-logo.jpeg",
    phone: "918439239350",
    phoneLabel: "+91 8439239350",
    email: "ayush@promopact.in",
    yearsExperience: "7+",
    vcard: { file: "Ayush_Agarwal_PROMOPACT.vcf", n: "Agarwal;Ayush;;;" },
    qr: { name: "Ayush Agarwal", title: "Senior Sales Manager", email: "ayush@promopact.in" },
  },
  {
    slug: "keerti_Dutta",
    name: "Keerti Dutta",
    firstName: "Keerti",
    designation: "Senior Sales Manager",
    photo: "photo.webp",
    banner: "banner.webp",
    favicon: "ak-logo.jpeg",
    phone: "918094249268",
    phoneLabel: "+91 9289972243",
    email: "keerti@promopact.in",
    yearsExperience: "7+",
    vcard: { file: "Keerti_Dutta_PROMOPACT.vcf", n: "Dutta;Keerti;;;" },
    qr: { name: "Keerti Dutta", title: "Senior Sales Manager", email: "keerti@promopact.in" },
  },
];

export const getPerson = (slug: string) => PEOPLE.find((person) => person.slug === slug);

export function qrCodeUrl({ phone, qr }: Person) {
  const text = (value: string) => encodeURIComponent(value).replace(/%20/g, "+");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${text(qr.name)}`,
    "ORG:PROMOPACT+Marketing+India+Pvt+Ltd",
    `TITLE:${text(qr.title)}`,
    `TEL;TYPE=WORK,VOICE:%2B${phone}`,
    `EMAIL;TYPE=PREF,INTERNET:${text(qr.email)}`,
    "END:VCARD",
  ];
  return `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${lines.join("%0A")}`;
}

export function vcardText(person: Person) {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${person.vcard.n}`,
    `FN:${person.name}`,
    "ORG:PROMOPACT Marketing India Pvt Ltd",
    `TITLE:${person.designation}`,
    `TEL;TYPE=CELL,VOICE:+${person.phone}`,
    `TEL;TYPE=WORK,VOICE:+${person.phone}`,
    `EMAIL;TYPE=PREF,INTERNET:${person.email}`,
    "URL:https://promopact.in/",
    "ADR;TYPE=WORK:;;Office No.- 1003 10th Floor Pearls Business Park;Netaji Subhash Place;New Delhi;110034;India",
    "NOTE:PROMOPACT Marketing India Pvt Ltd - Digital Marketing & Google AI Modeling",
    "END:VCARD",
  ].join("\r\n");
}
