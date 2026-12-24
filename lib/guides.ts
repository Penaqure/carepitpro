export type Guide = {
  slug: string;
  title: string;
  summary: string;
  lead: string;
  sections: { heading: string; text?: string; list?: string[] }[];
  /** Optional table, used by the warning lights guide. */
  lights?: { name: string; level: "red" | "amber"; meaning: string; action: string }[];
  related: { label: string; href: string; service: string };
};

export const guides: Guide[] = [
  {
    slug: "summer-checks",
    title: "Get your car ready for summer",
    summary: "Six checks worth doing before the hottest months.",
    lead: "Heat is hard on batteries, tyres and cooling systems. These checks take a few minutes and can save you a roadside wait.",
    sections: [
      { heading: "Check the tyres when they are cold", text: "Use the pressure on the label inside the driver's door, not the maximum printed on the tyre. Check before you drive, because pressure rises as tyres warm up. Look for cracks and bulges in the sidewall, and check the spare too." },
      { heading: "Look at the coolant", text: "With the engine completely cold, the level should sit between the two marks on the tank. Never open the cap on a hot engine. If the level keeps dropping, there is a leak to find." },
      { heading: "Test the battery", text: "Heat shortens battery life. Slow starting and dim lights are common warnings, though some batteries fail without any. A quick test shows how much is left." },
      { heading: "Check the oil", text: "Park on level ground and follow the method in your manual. If a service is due soon, do it before summer." },
      { heading: "Replace hard wipers", text: "Sun dries out the rubber even if you rarely use the wipers. Blades that smear or judder need to be changed." },
      { heading: "Listen to the air conditioning", text: "Weak airflow often points to a clogged cabin filter. Air that moves well but stays warm needs a proper check." },
    ],
    related: { label: "Mechanical Assistance", href: "/services/minor-mechanical", service: "mechanical" },
  },
  {
    slug: "washing-off-sand",
    title: "Wash off sand without scratching the paint",
    summary: "Most swirl marks come from washing. The order you do things in matters.",
    lead: "Sand is abrasive. If you wipe a dusty car, you drag it across the paint. Rinse first and the rest gets easier.",
    sections: [
      { heading: "Before you start", text: "Wash in the shade, on cool panels. Water and shampoo that dry in the sun leave marks of their own.", list: ["Car shampoo, not dish soap", "Two buckets: one for shampoo, one for rinsing", "A soft microfibre wash mitt", "A clean, dry microfibre towel"] },
      { heading: "Rinse until the grit is gone", text: "Start at the roof and work down. Take your time on the lower doors and behind the wheels, where most of the sand collects." },
      { heading: "Wash from the top", text: "Use light pressure and straight lines. Rinse the mitt in the plain water after every panel, before it goes back into the shampoo. Leave the wheels for last and use a separate mitt." },
      { heading: "Dry it straight away", text: "Lay the towel on the panel and pull it gently. If a towel or mitt falls on the ground, do not use it again until it has been washed." },
      { heading: "What to avoid", list: ["Wiping dust off a dry car with a cloth or duster", "Brushes that have been used on other cars", "Scraping bird droppings. Soften them with water first"] },
    ],
    related: { label: "Ceramic polishing", href: "/services/ceramic-polishing", service: "ceramic" },
  },
  {
    slug: "warning-lights",
    title: "What common warning lights mean",
    summary: "Which ones mean stop now, and which can wait for a booking.",
    lead: "As a general rule, red means stop as soon as it is safe, and amber means have it checked soon. Symbols vary, so your owner's manual has the final word.",
    lights: [
      { name: "Oil pressure", level: "red", meaning: "The engine may not be getting enough oil.", action: "Stop safely and switch the engine off. Do not drive on." },
      { name: "Engine temperature", level: "red", meaning: "The engine is overheating.", action: "Stop safely, switch off and let it cool. Do not open the coolant cap." },
      { name: "Brake system", level: "red", meaning: "The parking brake is on, the fluid is low or there is a fault.", action: "Release the parking brake. If the light stays on, do not drive." },
      { name: "Battery or charging", level: "red", meaning: "The battery is not being charged.", action: "Switch off what you do not need and have it checked right away. The car may stop." },
      { name: "Check engine", level: "amber", meaning: "The engine computer has stored a fault.", action: "Have it checked soon. If the light flashes, ease off and stop when it is safe." },
      { name: "Tyre pressure", level: "amber", meaning: "At least one tyre is low.", action: "Slow down, look at the tyres and set the pressure when you can." },
      { name: "ABS", level: "amber", meaning: "Anti-lock braking may not work.", action: "Normal braking usually remains. Drive gently and have it checked." },
    ],
    sections: [
      { heading: "Before you contact us", text: "Take a photo of the dashboard and note what the car was doing when the light came on. If the car is not safe to drive, arrange recovery first." },
    ],
    related: { label: "Electrical Assistance", href: "/services/minor-electrical", service: "electrical" },
  },
  {
    slug: "coated-car-care",
    title: "Look after a coated car",
    summary: "The first days matter most. After that, gentle washing does the job.",
    lead: "A coating makes cleaning easier, but it still needs care. The written instructions for your product always come first.",
    sections: [
      { heading: "While it cures", text: "The coating needs time to harden fully. Your aftercare sheet gives the exact period for your product. Until then:", list: ["Keep the car dry as far as you can", "Do not wash it or use any chemicals on it", "If water or bird droppings land on it, dab them off gently with clean, damp microfibre"] },
      { heading: "Regular washing", text: "Use a pH-neutral car shampoo and a soft mitt. Dry the car afterwards, because hard water can leave mineral spots on a coating just as it does on paint." },
      { heading: "Avoid automatic brushes", text: "They carry grit from other cars. A coating can still pick up fine scratches." },
      { heading: "When water stops beading", text: "It does not always mean the coating has worn off. A film of dirt or minerals can hide the effect. Wash the car properly first, then ask us to look at it if nothing changes." },
    ],
    related: { label: "Ceramic polishing", href: "/services/ceramic-polishing", service: "ceramic" },
  },
];
