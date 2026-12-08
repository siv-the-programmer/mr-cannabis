import type { CatalogueItem, DB, Member, Plan, StaffMember } from "./types";

/** Central configuration — change the WhatsApp number here / in Admin → Settings. */
export const CONFIG = {
  whatsappDisplay: "069 280 3838",
  whatsappIntl: "27692803838",
};

export const CATALOGUE: CatalogueItem[] = [
  { id:"continental", name:"Continental Combo", price:2000, category:"Combos", featured:true, badge:"Best Value", hue:145, image:"/images/bud-dark.jpg",
    composition:["5g Split Indoor","5g Triple A Indoor","50g Lemon Skunk","50g Diesel Duff","20g Grape Pie"],
    extras:["1 Indoor Trim Pre Roll","1 lighter"],
    description:"The full Continental selection as listed on the Mr Cannabis flyer. Confirm details with our team before sending your enquiry." },
  { id:"indica", name:"Indica Combo", price:800, category:"Combos", hue:160, image:"/images/frosty-purple.jpg",
    composition:["50g Diesel Duff"], extras:["1 Indoor Mix Trim Pre Roll","1 lighter"],
    description:"Indica Combo as listed on the flyer." },
  { id:"whole-moth", name:"Whole Moth Combo", price:1000, category:"Combos", hue:120, image:"/images/plant-dark.jpg",
    composition:["50g Candy Gilato","50g Lemon Skunk"], extras:["1 Indoor Mix Trim Pre Roll","1 lighter"],
    description:"Whole Moth Combo as listed on the flyer." },
  { id:"stew", name:"Stew Combo", price:600, category:"Combos", hue:95, image:"/images/joint-buds.jpg",
    composition:["50g Candy Gilato"], extras:["1 Indoor Mix Trim Pre Roll","1 lighter"],
    description:"Stew Combo as listed on the flyer." },
  { id:"durban-poison", name:"Durban Poison", price:800, category:"Single Strains", hue:45, image:"/images/bud-sunlight.jpg",
    composition:["50g Durban Poison"], extras:["1 Indoor Mix Trim Pre Roll","1 lighter"],
    description:"Durban Poison — 50g as listed on the flyer." },
  { id:"mzansi-safari", name:"Mzansi Safari Combo", price:1000, category:"Combos", featured:true, hue:130, image:"/images/bud-block.jpg",
    composition:["20g Grape Pie","10g Durban Poison","20g Banana Haze","10g Diesel Duff","10g Lemon Skunk"],
    extras:["3 Indoor Mix Trim Pre Rolls","1 lighter"],
    description:"Mzansi Safari Combo as listed on the flyer." },
  { id:"top5", name:"Top 5 Combo", price:800, category:"Combos", hue:175, image:"/images/frosty-macro.jpg",
    composition:["10g Durban Poison","10g Grape Pie","10g Banana Haze","10g Diesel Duff","10g Lemon Skunk"],
    extras:["2 Indoor Mix Trim Pre Rolls","1 lighter"],
    description:"Top 5 Combo as listed on the flyer." },
  { id:"ccm", name:'CCM "The Combination"', price:600, category:"Combos", hue:110, image:"/images/table-prep.jpg",
    composition:["10g Lemon Skunk","10g Durban Poison","10g Banana Haze","10g Candy Gilato"],
    extras:["1 Indoor Mix Trim Pre Roll","1 lighter"],
    description:'CCM "The Combination" as listed on the flyer.' },
  { id:"big-boy", name:"Big Boy Combination", price:600, category:"Combos", hue:190, image:"/images/bud-tip.jpg",
    composition:["10g Diesel Duff","10g Blackwater","10g Chem Dawg"],
    extras:["1 Indoor Mix Trim Pre Roll","1 lighter"],
    description:"Big Boy Combination as listed on the flyer." },
  { id:"bafana", name:"Bafana Bafana Combo", price:500, category:"Combos", hue:80, image:"/images/plant-purple.jpg",
    composition:["10g Banana Haze","10g Lemon Skunk","10g Durban Poison"],
    extras:["1 Indoor Mix Trim Pre Roll","1 lighter"],
    description:"Bafana Bafana Combo as listed on the flyer." },
  { id:"akila", name:"Akila Combo", price:450, category:"Combos", hue:65, image:"/images/hands-roll.jpg",
    composition:["10g Lemon","10g OG Kush","10g Candy Gilato"],
    extras:["1 Indoor Mix Trim Pre Roll","1 lighter"],
    description:"Akila Combo as listed on the flyer." },
  { id:"lemon-skunk", name:"Lemon Skunk", price:700, category:"Single Strains", hue:55, image:"/images/frosty-bud.jpg", badge:"Sativa Strain",
    composition:["Sativa Strain","50g Lemon Skunk"], extras:["2 Indoor Trim","1 lighter"],
    description:"Lemon Skunk — Sativa Strain, as listed on the flyer." },
];

/** Fallback photos by listing id — covers demo databases saved in localStorage before images existed. */
export const IMAGE_BY_ID: Record<string, string> = Object.fromEntries(CATALOGUE.map(c => [c.id, c.image ?? "/images/bud-dark.jpg"]));
export const catalogueImage = (c: { id: string; image?: string }) => c.image ?? IMAGE_BY_ID[c.id] ?? "/images/bud-dark.jpg";

/** There is exactly one plan: the Membership Plan. Edit it in Admin → Membership Plan. */
export const PLANS: Plan[] = [
  { id:"club", name:"Membership Plan", description:"The single Mr Cannabis membership. One plan for every member — final pricing is confirmed by Mr Cannabis before launch.", benefits:["Digital membership card with QR code","Member portal access","Catalogue enquiries via WhatsApp","QR-verified delivery at your door","Member notifications"], displayPrice:"To be confirmed", enabled:true, featured:true },
];

export const STAFF: StaffMember[] = [
  { id:"staff-1", name:"Mr Cannabis Owner", email:"admin@mrcannabis.co.za", role:"Owner / Administrator", enabled:true },
  { id:"staff-2", name:"Lerato Nkosi", email:"lerato@mrcannabis.co.za", role:"Memberships", enabled:true },
  { id:"staff-3", name:"James Petersen", email:"james@mrcannabis.co.za", role:"Enquiries", enabled:true },
  { id:"staff-4", name:"Aisha Daniels", email:"aisha@mrcannabis.co.za", role:"Support", enabled:false },
];

type Seed = [string,string,string,string,string,Member["status"],string];
const SEED_MEMBERS: Seed[] = [
  // first,last,email,phone,city,status,username,joinedOffset handled below
  ["Thandi","Mokoena","thandi.mokoena@demo.co.za","082 345 6789","Cape Town","Approved","thandi_m"],
  ["Sipho","Dlamini","sipho.dlamini@demo.co.za","073 456 7890","Johannesburg","Pending","sipho_d"],
  ["Johan","van der Merwe","johan.vdm@demo.co.za","079 567 8901","Pretoria","Rejected","johan_vdm"],
  ["Mariam","Pillay","mariam.pillay@demo.co.za","084 678 9012","Durban","Suspended","mariam_p"],
  ["Lungile","Ndlovu","lungile.ndlovu@demo.co.za","083 789 0123","Cape Town","Approved","lungile_n"],
  ["Pieter","Botha","pieter.botha@demo.co.za","072 890 1234","Stellenbosch","Approved","pieter_b"],
  ["Zanele","Mkhize","zanele.mkhize@demo.co.za","061 901 2345","Umlazi","Under Review","zanele_m"],
  ["Ahmed","Cassim","ahmed.cassim@demo.co.za","082 012 3456","Cape Town","Approved","ahmed_c"],
  ["Nomsa","Khumalo","nomsa.khumalo@demo.co.za","074 123 4567","Soweto","Pending","nomsa_k"],
  ["Ruan","Erasmus","ruan.erasmus@demo.co.za","083 234 5678","Bloemfontein","Approved","ruan_e"],
  ["Bongani","Zulu","bongani.zulu@demo.co.za","060 345 6789","Durban","Approved","bongani_z"],
  ["Elna","Pretorius","elna.pretorius@demo.co.za","079 456 7890","Gqeberha","Pending","elna_p"],
  ["Kagiso","Molefe","kagiso.molefe@demo.co.za","082 567 8901","Polokwane","Approved","kagiso_m"],
  ["Sarah","Abrahams","sarah.abrahams@demo.co.za","071 678 9012","Cape Town","Under Review","sarah_a"],
  ["David","Okeke","david.okeke@demo.co.za","084 789 0123","Lagos / Cape Town","Approved","david_o"],
  ["Anika","Steyn","anika.steyn@demo.co.za","073 890 1234","Paarl","Pending","anika_s"],
  ["Sibusiso","Mabuza","sibusiso.mabuza@demo.co.za","082 901 2345","Mbombela","Approved","sibusiso_m"],
  ["Fatima","Hassan","fatima.hassan@demo.co.za","061 012 3456","Cape Town","Suspended","fatima_h"],
  ["Thabo","Sekhukhune","thabo.sekhukhune@demo.co.za","079 123 4567","Rustenburg","Approved","thabo_s"],
  ["Ingrid","Louw","ingrid.louw@demo.co.za","084 234 5678","Hermanus","Under Review","ingrid_l"],
  ["Mandla","Nxumalo","mandla.nxumalo@demo.co.za","072 345 6789","East London","Pending","mandla_n"],
  ["Chantelle","Williams","chantelle.williams@demo.co.za","083 456 7890","Mitchells Plain","Approved","chantelle_w"],
];
const dobs = ["1994-03-12","1989-07-25","1991-11-03","1996-01-19","1987-05-30","1993-09-14","1998-02-08","1985-12-22","1992-06-17","1990-04-28","1995-08-09","1988-10-31","1997-03-15","1994-07-21","1991-01-27","1999-06-05","1986-11-18","1993-04-02","1989-09-23","1984-02-16","1996-08-27","1995-05-11"];

export function seedDB(): DB {
  let seq = 1001;
  const members: Member[] = SEED_MEMBERS.map((s, i) => {
    const approved = s[5] === "Approved" || s[5] === "Suspended";
    const num = approved ? seq++ : null;
    const appDate = new Date(2026, 10 - (i % 5), 3 + (i * 2) % 24).toISOString();
    return {
      id: `mem-${i + 1}`, memberId: approved ? `MC-M-${1000 + i + 1}` : null,
      membershipNumber: approved ? `MC-${num}` : null,
      applicationRef: `MC-APP-2026-${String(100 + i).padStart(4, "0")}`,
      firstName: s[0], lastName: s[1], email: s[2], phone: s[3], city: s[4],
      dob: dobs[i], username: (s[6] as string) + "", passwordDemo: "Demo1234!",
      status: s[5] as Member["status"], planId: "club",
      applicationDate: appDate,
      approvedDate: approved ? appDate : undefined, joinDate: approved ? appDate : undefined,
      rejectionReason: s[5] === "Rejected" ? "Incomplete information provided — please contact support to re-apply." : undefined,
      internalNotes: [], avatarHue: (i * 37) % 360,
      timeline: [{ date: appDate, text: "Application submitted" }, ...(approved ? [{ date: appDate, text: `Approved — membership ${`MC-${num}`}` }] : [])],
    };
  });
  const item = (id: string) => CATALOGUE.find(c => c.id === id)!;
  const enq = (n: number, m: Member, ids: string[], status: DB["enquiries"][number]["status"], daysAgo: number, note = ""): DB["enquiries"][number] => {
    const date = new Date(Date.now() - daysAgo * 864e5).toISOString();
    return {
      id: `enq-${n}`, ref: `MC-ENQ-2026-${String(2000 + n).padStart(4, "0")}`,
      memberDbId: m.id, customerName: `${m.firstName} ${m.lastName}`,
      membershipNumber: m.membershipNumber, memberId: m.memberId,
      phone: m.phone, email: m.email, date,
      items: ids.map(id => ({ name: item(id).name, price: item(id).price, qty: 1 })),
      note, status, adminNotes: [],
      ...(status === "Out for delivery" ? { delivery: { status: "Out for delivery" as const, dispatchedAt: date, dispatchedBy: "Mr Cannabis Owner" } } : {}),
      source: "Portal enquiry (recorded before WhatsApp handoff)",
    };
  };
  const approvedMembers = members.filter(m => m.status === "Approved");
  const enquiries = [
    enq(1, approvedMembers[0], ["continental"], "New", 0, "Please confirm availability."),
    enq(2, approvedMembers[1], ["akila","bafana"], "Reviewing", 1),
    enq(3, approvedMembers[2], ["lemon-skunk"], "Responded", 2, "Interested in the Lemon Skunk listing."),
    enq(4, approvedMembers[3], ["mzansi-safari"], "Out for delivery", 1),
    enq(5, approvedMembers[4], ["top5"], "Closed", 5),
    enq(6, approvedMembers[5], ["durban-poison"], "Reviewing", 3),
    enq(7, approvedMembers[6], ["ccm"], "New", 0),
    enq(8, approvedMembers[7], ["whole-moth"], "Responded", 6),
    enq(9, approvedMembers[8], ["big-boy"], "New", 2),
    enq(10, approvedMembers[9], ["stew"], "Closed", 8),
    enq(11, approvedMembers[10], ["indica"], "Reviewing", 4),
    enq(12, approvedMembers[0], ["akila"], "New", 0, "Please confirm availability."),
  ];
  const notifications: DB["notifications"] = [
    { id:"n1", memberDbId:"mem-1", title:"Welcome to Mr Cannabis Members Club", body:"Your membership is approved. Your digital member card is available in your portal.", type:"Application approved", date:new Date().toISOString(), read:false },
    { id:"n2", memberDbId:"mem-1", title:"Enquiry recorded", body:"Enquiry MC-ENQ-2026-2001 was recorded in your portal. Remember to press Send in WhatsApp to send it to us.", type:"Enquiry recorded", date:new Date().toISOString(), read:false },
    { id:"n3", memberDbId:null, title:"Members Club announcement", body:"Welcome to the club. Browse the current menu — catalogue details are confirmed with Mr Cannabis on WhatsApp.", type:"Announcement", date:new Date(Date.now()-864e5).toISOString(), read:true },
    { id:"n4", memberDbId:"mem-2", title:"Application received", body:"Your membership application was received and is pending review.", type:"Application received", date:new Date(Date.now()-864e5*2).toISOString(), read:false },
    { id:"n5", memberDbId:"mem-3", title:"Application update", body:"Your application was not approved. See the membership page for the admin note.", type:"Application rejected", date:new Date(Date.now()-864e5*3).toISOString(), read:true },
  ];
  const communications: DB["communications"] = enquiries.slice(0, 8).map((e, i) => ({
    id: `comm-${i+1}`, customer: e.customerName, type: i % 2 ? "WhatsApp handoff prepared" : "Portal enquiry recorded",
    date: e.date, reference: e.ref, notes: "Recorded when the member prepared the enquiry. The WhatsApp message is sent by the member manually in WhatsApp.",
    status: e.status,
  }));
  return {
    members, enquiries, notifications, plans: PLANS, staff: STAFF, communications, catalogue: CATALOGUE,
    settings: {
      businessName: "Mr Cannabis", whatsappDisplay: "069 280 3838", whatsappIntl: "27692803838",
      contactEmail: "hello@mrcannabis.co.za", announcement: "Welcome to the Mr Cannabis Members Club — browse the menu, apply for membership, and enquire via WhatsApp.",
      announcementEnabled: true, footerText: "Premium cannabis lifestyle brand and private members community, Cape Town, South Africa.",
      minimumAge: 18, promotionEnabled: false,
      promotionText: "December promotion (dates to be confirmed by the owner — disabled by default)",
    },
    session: null, nextMembershipSeq: seq, nextEnquirySeq: 2013,
  };
}
export const ADMIN = { email: "admin@mrcannabis.co.za", password: "Admin1234!" };
export const FAQS = [
  { q:"What is the Mr Cannabis Members Club?", a:"The Members Club is the private community area of this website. You register, your application is reviewed, and once approved you receive a membership number and a digital member card for use in the member portal. No payment is taken on this website — enquiries are confirmed with you on WhatsApp." },
  { q:"How do I join?", a:"Create an account on the Registration page, complete all steps, and accept the privacy notice and membership terms. Your application starts as Pending Review. In production, membership is only confirmed after identity and eligibility checks required by law have been completed by the business." },
  { q:"What does my membership number do?", a:"Your membership number (for example MC-1001) and Member ID identify your account in the portal and are automatically included when you prepare a catalogue enquiry. You never need to type them manually." },
  { q:"How does the catalogue enquiry work?", a:"Browse the Menu, add listings to your enquiry, review the prepared message, then open WhatsApp. The message is pre-filled with your account details and an enquiry reference — you must press Send in WhatsApp yourself. Opening WhatsApp does not by itself submit anything." },
  { q:"What is the digital member card?", a:"Your membership credential in your portal, with a QR code. It is not a legal permit or authorisation to purchase cannabis. At delivery, open your card and show the QR — the courier scans it to verify you before marking the delivery complete." },
  { q:"Can I change my details later?", a:"Yes — approved and pending members can edit their profile in the portal. Your membership number and internal Member ID cannot be changed." },
  { q:"How do I contact Mr Cannabis?", a:"Use the Contact page or WhatsApp on 069 280 3838 (international: +27 69 280 3838). Please include your enquiry reference if you have one." },
  { q:"How do I pay?", a:"No card payment is taken on this website. Prepare your enquiry here, send it on WhatsApp (you press Send), and Mr Cannabis confirms availability, the total and payment arrangements with you directly. At delivery your courier scans the QR on your member card to complete the handover." },
];
