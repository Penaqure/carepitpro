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
    title: "Oil and filter changes",
    lead: "Fresh oil that matches your engine's specification, a new filter, and a clear note of what went in.",
    image: { src: "/images/workshop.jpg", alt: "Gloved hands fitting a new oil filter in an engine bay", position: "50% 35%" },
    covers: ["Draining the old engine oil", "Replacing the oil filter", "Refilling with oil of the agreed grade", "Checking the level and looking for leaks"],
    signs: ["The service interval in your owner's manual has come up, by distance or by time", "The oil level is low on the dipstick or the dashboard display", "The car mostly makes short trips or sits in heavy traffic in the heat", "You bought the car used and do not know when it was last done"],
    steps: [
      { name: "Match the oil", text: "We check the grade and specification your engine needs, then agree the product and price." },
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
    title: "Minor mechanical work",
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
    title: "Minor electrical work",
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
    search: "Car ceramic coating",
    title: "Ceramic coating",
    lead: "A bonded layer that adds gloss and makes washing easier. Good preparation does much of the work.",
    image: { src: "/images/coatings.jpg", alt: "Carepit Pro graphene and borophene coating bottles with their boxes", position: "28% 60%" },
    covers: ["A paint inspection before anything is agreed", "A wash and decontamination", "Polishing where it is needed and approved", "Coating, curing and written aftercare"],
    signs: ["The car is new and you want to keep the finish", "The paint has just been polished", "You want dust and dirt to wash off more easily", "The car is parked outside for much of the day"],
    steps: coatingSteps,
    tell: "The make, model, year and colour, whether the car has been coated, wrapped or repainted before, and where it is usually parked.",
    limit: "A coating does not make paint scratch-proof, does not stop stone chips and does not replace paint-protection film.",
    questions: [
      { q: "How long does a coating last?", a: "It depends on the product, the preparation, where the car is kept and how it is washed. Ask for the written terms of the product we recommend." },
      { q: "Do I still need to wash the car?", a: "Yes. Dirt lets go more easily, but dust, bird droppings and hard-water spots still need to come off." },
    ],
  },
  polishing: {
    search: "Car polishing",
    title: "Polishing",
    lead: "Machine polishing to reduce haze and swirl marks. We look at the paint first, then agree how far to go.",
    image: { src: "/images/polishing.jpg", alt: "A machine polisher working on glossy black paint", position: "50% 45%" },
    covers: ["A paint assessment under strong light", "A wash and surface preparation", "Machine polishing of the agreed panels", "A final wipe-down and inspection with you"],
    signs: ["You see fine circles in the paint under the sun or a street light", "The colour looks flat even after a wash", "The surface has light marks from car washes or cloths", "You plan to have the car coated"],
    steps: [
      { name: "Assess", text: "We look at the paint under strong light and show you what we see." },
      { name: "Agree the level", text: "You choose between a light improvement and deeper correction, with the limits explained." },
      { name: "Polish", text: "We work panel by panel, using the least aggressive method that gives the agreed finish." },
      { name: "Inspect together", text: "We go over the result with you and suggest how to keep it." },
    ],
    tell: "The make, model, year and colour, any panels that have been repainted, and the marks that bother you most.",
    limit: "Polishing removes a very thin layer of clear coat. Deep scratches and stone chips may stay visible, because chasing them can leave the paint too thin.",
    questions: [
      { q: "Will every scratch come out?", a: "No. As a rough guide, a scratch that catches your fingernail is usually too deep to polish out safely." },
      { q: "How often can a car be polished?", a: "As rarely as possible, since each correction removes some clear coat. Careful washing keeps the finish for longer." },
    ],
  },
  detailing: {
    search: "Car detailing",
    title: "Detailing",
    lead: "Careful cleaning, inside and out, for the places a quick wash does not reach.",
    image: { src: "/images/car-polished.jpg", alt: "The front of a glossy black car under strip lights", position: "50% 34%" },
    covers: ["A careful exterior hand wash", "Wheels, trim and glass", "Vacuuming and wiping down the cabin", "Finishing touches suited to each surface"],
    signs: ["Sand and dust have settled into the cabin", "The car has been standing for a while", "You are preparing to sell it or hand it back", "It has been a busy season of school runs or desert trips"],
    steps: [
      { name: "Walk around", text: "We look over the car with you and note stains, marks and delicate surfaces." },
      { name: "Agree", text: "You choose the areas to focus on and confirm the price." },
      { name: "Clean", text: "We work through each agreed area with products suited to the surface." },
      { name: "Check together", text: "We go over the finished car with you before you leave." },
    ],
    tell: "The make and model, the state of the cabin, the seat material, and any stains or smells you want us to look at.",
    limit: "Some stains, smells and sun damage are permanent. We tell you what is realistic before we start.",
    questions: [
      { q: "What is the difference between detailing and polishing?", a: "Detailing cleans and finishes the surfaces. Polishing uses a machine and an abrasive to improve the paint itself." },
      { q: "Should I empty the car first?", a: "Please take out valuables, documents and child seats. It also lets us reach more of the cabin." },
    ],
  },
};

const group = (items: typeof workshop, name: string, anchor: string) =>
  items.map((s) => ({ ...s, ...details[s.id], group: name, anchor }));

export const services = [...group(workshop, "Drive better", "drive-better"), ...group(appearance, "Look greater", "look-greater")];
