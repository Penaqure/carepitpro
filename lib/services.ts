import { appearance, coatingSteps, workshop } from "./content";

type Detail = {
  /** How people search for it. Used in the page title on Google. */
  search: string;
  title: string;
  lead: string;
  /** A photo, or the name of a line drawing in AccessoryArt. */
  image?: { src: string; alt: string; position?: string };
  art?: string;
  covers: string[];
  signs: string[];
  steps: { name: string; text: string }[];
  tell: string;
  limit: string;
  questions: { q: string; a: string }[];
};

// "covers" lists typical work. Confirm it with the workshop before publishing changes.
const details: Record<string, Detail> = {
  oil: {
    search: "Car oil and filter change",
    title: "Oil & Fluid Care",
    lead: "Premium oil brands, chosen to the exact specification your vehicle's maker sets, with a new filter and a premium assured service.",
    image: { src: "/images/workshop.jpg", alt: "Gloved hands fitting a new oil filter in an engine bay", position: "50% 35%" },
    covers: ["Premium-brand oil that meets your vehicle's specified grade and approval", "Draining the old engine oil", "Replacing the oil filter", "Refilling to the correct level", "Checking the level and looking for leaks"],
    signs: ["The service interval in your owner's manual has come up, by distance or by time", "The oil level is low on the dipstick or the dashboard display", "The car mostly makes short trips or sits in heavy traffic in the heat", "You bought the car used and do not know when it was last done"],
    steps: [
      { name: "Match the oil", text: "We look up the grade and the maker's specification for your vehicle, then agree a premium-brand oil that meets it, and the price." },
      { name: "Drain and replace", text: "The old oil comes out and a new filter goes in." },
      { name: "Refill and check", text: "We refill to the correct level, run the engine and check for leaks." },
      { name: "Hand over", text: "We tell you which oil was used, so you have it for your records." },
    ],
    tell: "The make, model, year and engine size, the current mileage, and the date of the last oil change if you know it.",
    limit: "If the oil pressure light comes on while you drive, stop safely and turn the engine off. Do not drive to us. Arrange recovery first.",
    questions: [
      { q: "How often should the oil be changed?", a: "Follow the owner's manual. Many manuals give a shorter interval for hard use, such as high heat, dust and stop-start traffic, which describes a lot of driving here." },
      { q: "Can I bring my own oil?", a: "Ask us in your enquiry and tell us the exact product. It needs to match your engine's specification." },
    ],
  },
  mechanical: {
    search: "Minor car repairs",
    title: "Mechanical Assistance",
    lead: "Routine jobs and basic fault checks, with the findings explained before any work is agreed.",
    art: "disc",
    covers: ["Basic checks for a noise, a vibration or a leak", "Checks of fluids, belts and hoses", "Routine replacement of everyday wear parts", "Practical maintenance between major services"],
    signs: ["You hear a new squeak, knock or rattle", "There is a fresh spot of fluid where you park", "The car feels different when it brakes, steers or idles", "You have a long drive coming up and want the basics checked"],
    steps: [
      { name: "Describe", text: "You tell us what you notice and when it happens." },
      { name: "Check", text: "We look at the likely causes and explain what we find." },
      { name: "Agree", text: "You confirm the parts, the scope and the price." },
      { name: "Fix and test", text: "We do the agreed work and check the result with you." },
    ],
    tell: "What you notice, when it started, and whether it happens cold, hot, at speed or when braking. A short video of a noise can help when you visit.",
    limit: "We do minor work. Major engine, gearbox and body repairs need a specialist workshop, and we will say so if that is what the car needs.",
    questions: [
      { q: "What counts as minor?", a: "Routine tasks and simple part replacements that do not need the engine or gearbox to come apart. Describe the problem and we will tell you if it is a job for us." },
      { q: "Is it safe to drive to you?", a: "If the brakes or steering feel wrong, the engine is overheating or a red warning light is on, do not drive. Arrange recovery instead." },
    ],
  },
  electrical: {
    search: "Car electrical repairs",
    title: "Electrical Assistance",
    lead: "Basic checks, small repairs and tidy fitting of lights and accessories that suit your vehicle.",
    art: "drl",
    covers: ["Basic battery and charging checks", "Bulb and fuse replacement", "Minor wiring repairs", "Fitting compatible lights and accessories"],
    signs: ["The engine turns over slowly in the morning", "A light is dim, flickering or out", "A socket, switch or accessory has stopped working", "You want daytime running lights or LED bulbs fitted"],
    steps: [
      { name: "Check the basics", text: "We start with the battery, the fuses and the connections." },
      { name: "Explain", text: "We describe the fault, or confirm that the accessory suits your car." },
      { name: "Agree", text: "You confirm the parts, the scope and the price." },
      { name: "Fit and test", text: "We complete the work and test it with you before you leave." },
    ],
    tell: "The make, model and year, what has stopped working, and anything that was fitted or repaired recently.",
    limit: "Complex faults, control-unit programming and high-voltage work on hybrid and electric cars are outside this service.",
    questions: [
      { q: "Do batteries fail faster in the heat?", a: "Yes. High temperatures speed up the ageing of a lead-acid battery, so it is worth testing yours before summer." },
      { q: "Will new lights affect my warranty or inspection?", a: "They can. It depends on the vehicle and the product, so we check suitability first. Ask your dealer if the car is under warranty." },
    ],
  },
  ceramic: {
    search: "Car polishing and ceramic coating",
    title: "Ceramic polishing",
    lead: "Machine polishing to bring back the gloss, then a ceramic coating to help keep it. We look at the paint first and agree how far to go.",
    image: { src: "/images/polishing.jpg", alt: "A machine polisher working on glossy black paint", position: "50% 45%" },
    covers: ["A paint assessment under strong light", "A wash and decontamination", "Machine polishing of the agreed panels", "Ceramic coating, curing and written aftercare"],
    signs: ["You see fine circles in the paint under the sun or a street light", "The colour looks flat even after a wash", "The car is new and you want to keep the finish", "You want dust and dirt to wash off more easily"],
    steps: [
      { name: "Assess", text: "We look at the paint under strong light, show you what we see and confirm the product, scope and price." },
      { name: "Prepare", text: "We wash and decontaminate the paint so nothing is ground in or sealed under the coating." },
      { name: "Polish", text: "We work panel by panel, using the least aggressive method that gives the agreed finish." },
      { name: "Coat and hand over", text: "We apply and cure the coating, check the finish with you and explain washing and aftercare." },
    ],
    tell: "The make, model, year and colour, any panels that have been repainted, wrapped or coated before, and the marks that bother you most.",
    limit: "Polishing removes a very thin layer of clear coat, so deep scratches and stone chips may stay visible. A coating does not make paint scratch-proof and does not stop stone chips.",
    questions: [
      { q: "Will every scratch come out?", a: "No. As a rough guide, a scratch that catches your fingernail is usually too deep to polish out safely." },
      { q: "How long does a coating last?", a: "It depends on the product, the preparation, where the car is kept and how it is washed. Ask for the written terms of the product we recommend." },
      { q: "Do I still need to wash the car?", a: "Yes. Dirt lets go more easily, but dust, bird droppings and hard-water spots still need to come off." },
    ],
  },
  graphene: {
    search: "Graphene and borophene car coating",
    title: "Graphene & Borophene",
    lead: "Coatings with graphene or borophene in the formula. We compare the products with you before you choose.",
    image: { src: "/images/coatings.jpg", alt: "Carepit Pro graphene and borophene coating bottles with their boxes", position: "28% 60%" },
    covers: ["A paint inspection before anything is agreed", "A wash and decontamination", "Polishing where it is needed and approved", "Coating, curing and written aftercare"],
    signs: ["The car is new and you want to keep the finish", "The paint has just been polished", "The car is parked outside for much of the day", "You want to compare coatings before you choose"],
    steps: coatingSteps,
    tell: "The make, model, year and colour, whether the car has been coated, wrapped or repainted before, and where it is usually parked.",
    limit: "A coating does not make paint scratch-proof, does not stop stone chips and does not replace paint-protection film.",
    questions: [
      { q: "Is borophene better than graphene?", a: "The name alone does not prove a better result. Compare the actual product, the preparation and the written terms." },
      { q: "How long does a coating last?", a: "It depends on the product, the preparation, where the car is kept and how it is washed. Ask for the written terms of the product we recommend." },
    ],
  },
  ppf: {
    search: "Paint protection film (PPF)",
    title: "PPF detailing",
    lead: "Clear paint-protection film fitted to the panels that take the most hits, after the paint is cleaned and prepared.",
    image: { src: "/images/car-polished.jpg", alt: "The front of a glossy black car under strip lights", position: "30% 60%" },
    covers: ["A paint inspection and a choice of panels", "A wash, decontamination and polishing where needed", "Film cut and fitted to the agreed panels", "A check of the edges and written aftercare"],
    signs: ["The car is new and you want to keep the paint as it is", "You drive on highways where stones and sand fly up", "The front bumper, bonnet or mirrors already show chips", "You want to protect paint on a leased car"],
    steps: [
      { name: "Inspect and agree", text: "We look at the paint with you and agree the panels, the film and the price." },
      { name: "Prepare", text: "We clean and decontaminate the panels, and polish where needed, because the film shows what is beneath it." },
      { name: "Fit", text: "We fit the film panel by panel and work the edges so they sit flat." },
      { name: "Check and hand over", text: "We go over the finish with you and explain washing and the first days after fitting." },
    ],
    tell: "The make, model, year and colour, which panels you want covered, and whether any panels have been repainted.",
    limit: "Film reduces stone chips and light scratches, but it does not hide damage that is already there, and it does not make the car immune to deep impacts.",
    questions: [
      { q: "Which panels should I cover?", a: "Most people start with the front: bumper, bonnet, wings and mirrors. We suggest an option for how and where you drive." },
      { q: "Can the film come off later?", a: "Yes. It is made to be removed. Factory paint usually comes away clean. Repainted panels carry more risk, so tell us about them." },
      { q: "How long does film last?", a: "It depends on the film, the sun and how the car is washed. Ask for the written warranty of the film we recommend." },
    ],
  },
  tint: {
    search: "Car window tinting",
    title: "Mirror tinting",
    lead: "Window film for less heat, less glare and more privacy, within the limits UAE traffic rules allow.",
    image: { src: "/images/car-polished.jpg", alt: "A glossy black car with dark side windows under strip lights", position: "85% 15%" },
    covers: ["A check of the glass and of any old film", "A choice of film within the legal limits for your car", "Cleaning the glass and fitting the film", "Advice on curing and cleaning"],
    signs: ["The cabin gets hot even with the air conditioning on", "Low sun makes driving uncomfortable", "You want more privacy in the car", "Old tint has bubbled, peeled or turned purple"],
    steps: [
      { name: "Check and agree", text: "We look at the windows, explain which films are allowed and confirm the film and the price." },
      { name: "Prepare", text: "We remove old film if needed and clean the glass thoroughly." },
      { name: "Fit", text: "We cut and fit the film to each window and smooth it out." },
      { name: "Hand over", text: "We check every window with you and explain when you can roll them down and how to clean them." },
    ],
    tell: "The make, model and year, which windows you want tinted, and whether the car has tint on it now.",
    limit: "UAE traffic rules limit how dark and how reflective tint can be. We only fit films that are allowed for your car, and we tell you the limits before we start.",
    questions: [
      { q: "When can I roll the windows down?", a: "Wait a few days so the film can settle. We tell you the time for the film we fit." },
      { q: "Will it make driving at night harder?", a: "Darker film lets in less light. We help you choose a level that keeps the view clear and stays within the rules." },
    ],
  },
};

const group = (items: typeof workshop, name: string, anchor: string) =>
  items.map((s) => ({ ...s, ...details[s.id], group: name, anchor }));

export const services = [...group(workshop, "Drive better", "drive-better"), ...group(appearance, "Drive Protected", "drive-protected")];
