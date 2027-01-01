export const workshop = [
  { id: "oil", slug: "oil-change", name: "Oil & Fluid Care", text: "Premium-brand engine oil matched to your vehicle's specification, a new filter and a premium assured service." },
  { id: "mechanical", slug: "minor-mechanical", name: "Mechanical Assistance", text: "Routine mechanical tasks, basic fault checks and practical maintenance." },
  { id: "electrical", slug: "minor-electrical", name: "Electrical Assistance", text: "Basic electrical checks and minor repairs, including work for compatible accessories." },
];

export const appearance = [
  { id: "ceramic", slug: "ceramic-polishing", name: "Ceramic polishing", text: "Machine polishing to restore the gloss, then a ceramic coating to help keep it, in our dedicated booth." },
  { id: "graphene", slug: "graphene-borophene", name: "Graphene & Borophene", text: "Coatings with graphene or borophene in the formula. We compare the products with you before you choose." },
  { id: "ppf", slug: "ppf-detailing", name: "PPF & Detailing", text: "Clear paint-protection film on the panels that take the most stone chips, and careful detailing inside and out." },
  { id: "tint", slug: "mirror-tinting", name: "Mirror tinting", text: "Window film for less heat, glare and more privacy, within UAE traffic rules." },
];

/** Options in the enquiry form. The API only accepts these ids. */
export const enquiryServices = [
  ...[...workshop, ...appearance].map(({ id, name }) => ({ id, name })),
  { id: "accessories", name: "Accessories" },
  { id: "other", name: "Something else" },
];

export const visitSteps = [
  { name: "Listen", text: "We learn about the vehicle, the concern and what matters most to you." },
  { name: "Explain", text: "We describe the recommended work, the product choices and what to expect." },
  { name: "Agree", text: "You confirm the scope and the price before the job begins." },
  { name: "Care", text: "We carry out the agreed work with attention to the vehicle and its finish." },
  { name: "Check and hand over", text: "We go through the finished work with you and explain any aftercare." },
];

export const faqs = [
  { topic: "Prices and booking", items: [
    { q: "How much will it cost?", a: "It depends on the vehicle, the products and the amount of work. We explain the options and you confirm the price before the job begins." },
    { q: "How do I arrange a visit?", a: "Send an enquiry with your phone number and the service you need. We will reply with the next step." },
    { q: "What should I include in an enquiry?", a: "The make, model and year help most. For a fault, tell us what you notice, when it started and whether a warning light is on." },
    { q: "What if you find something else during the work?", a: "We agree the scope with you first. Anything outside it is a new decision, so we explain it and you choose." },
  ] },
  { topic: "Workshop", items: [
    { q: "Do you do major engine or gearbox repairs?", a: "No. The workshop handles oil changes, minor mechanical and electrical work, and routine care. If a fault is beyond that, we will tell you." },
    { q: "Which oil will you use?", a: "One that matches the specification for your engine. We confirm the product with you before it goes in." },
    { q: "I do not know what is wrong. Can I still get in touch?", a: "Yes. Choose “Something else” in the enquiry form and describe what you see, hear or feel." },
  ] },
  { topic: "Paint and coatings", items: [
    { q: "Does a ceramic coating stop scratches?", a: "No. A coating makes the surface easier to clean and adds gloss, but it does not make paint scratch-proof and it does not replace paint-protection film." },
    { q: "Do I need polishing before a coating?", a: "Not always. A coating seals in the finish beneath it, so we assess the paint first and polish only where it is needed and agreed." },
    { q: "Is borophene better than graphene?", a: "The name alone does not prove a better result. Compare the actual product, the preparation and the written terms." },
  ] },
  { topic: "Accessories", items: [
    { q: "Will an accessory fit my car?", a: "Tell us the make, model and year. We check the fit and suitability before anything is installed." },
    { q: "Can you install lights as well?", a: "We fit compatible accessories as part of our minor electrical work. Suitability depends on the vehicle and the product." },
  ] },
];

export const coatingSteps = [
  { name: "Inspect and agree", text: "We review the paint, existing defects and your priorities, then confirm the product, scope and price." },
  { name: "Clean and prepare", text: "We wash and decontaminate the agreed surfaces, and polish where it is needed and approved." },
  { name: "Apply and cure", text: "We apply the coating in controlled conditions, following the manufacturer's instructions and curing period." },
  { name: "Check and hand over", text: "We inspect the finish and explain washing, cure restrictions and the maintenance plan." },
];

export const coatingComparison = [
  { topic: "What the name means", graphene: "Graphene is an atom-thin sheet of carbon.", borophene: "Borophene is an atom-thin sheet of boron." },
  { topic: "Inside a car coating", graphene: "Often a resin or ceramic coating enhanced with graphene-derived additives.", borophene: "Names vary. Some products use boron nitride and silica, and boron nitride is not pure borophene." },
  { topic: "Gloss and water behaviour", graphene: "Many products aim for gloss, slickness and water repellency. Results depend on the full formula.", borophene: "Many products aim for the same benefits. The name alone does not prove a better result." },
  { topic: "Heat, UV and chemicals", graphene: "Check the chosen product's test data and approved use.", borophene: "Ask for equivalent test data. Lab properties of a material do not prove protection on a car." },
  { topic: "Durability and warranty", graphene: "Service life depends on the product, preparation, use and maintenance.", borophene: "The same factors apply. A longer advertised warranty is not a direct measure of protection." },
  { topic: "Price", graphene: "Compare the whole package: preparation, coating, treated areas, aftercare and warranty.", borophene: "A higher price should come with a documented benefit for your needs." },
];

export const accessories = [
  { id: "wipers", name: "Wipers", text: "Replacement wipers selected for fit, visibility and everyday use." },
  { id: "lights", name: "Headlight bulbs and fittings", text: "Replacement and LED headlight bulbs, with the fittings to go with them, checked for fit and suitability for your vehicle." },
  { id: "fluids", name: "Lubricants and fluids", text: "Engine oils, lubricants and everyday fluids, matched to what your vehicle's maker specifies." },
  { id: "care", name: "Car care accessories", text: "Fragrances, organisers, phone mounts, mats and other everyday items for a tidier, fresher cabin." },
  { id: "mats", name: "3D mats and floor essentials", text: "Fitted 3D floor mats, grip pads and other floor essentials, chosen for your make and model." },
] as const;

/** What Carepit Pro stands for. Shown on the home and about pages. */
export const values = [
  { name: "The right products", text: "Premium brands, matched to the specification your vehicle's maker sets. No guesswork and no cheaper substitutes." },
  { name: "A price you agree first", text: "We explain the work and the options in plain words. Nothing starts until you have confirmed the scope and the price." },
  { name: "Care for every car", text: "The family SUV gets the same attention as the sports car. We treat each vehicle as if it were our own." },
  { name: "Everything in one stop", text: "Maintenance, protection and accessories under one roof in Mohamed Bin Zayed City, so one visit can cover it all." },
];
