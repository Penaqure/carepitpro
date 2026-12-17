import { enquiryServices } from "./content";

export type Enquiry = { name: string; phone: string; email: string; vehicle: string; when: string; service: string; message: string };
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

const limits: Record<keyof Enquiry, number> = { name: 80, phone: 25, email: 120, vehicle: 80, when: 80, service: 30, message: 1500 };

/** Shared by the form (instant feedback) and the API (the check that counts). */
export function checkEnquiry(input: Record<string, unknown>): { data: Enquiry; errors: EnquiryErrors } {
  const read = (key: keyof Enquiry) => (typeof input[key] === "string" ? (input[key] as string).trim() : "");
  const data: Enquiry = {
    name: read("name"), phone: read("phone"), email: read("email"),
    vehicle: read("vehicle"), when: read("when"), service: read("service"), message: read("message"),
  };
  const errors: EnquiryErrors = {};
  if (data.name.length < 2) errors.name = "Enter your name.";
  if (!/^[+\d][\d\s()-]+$/.test(data.phone) || data.phone.replace(/\D/g, "").length < 7)
    errors.phone = "Enter a phone number we can call, such as 050 123 4567.";
  if (data.email && !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(data.email))
    errors.email = "Check the email address, or leave it empty.";
  if (!enquiryServices.some((s) => s.id === data.service)) errors.service = "Choose what you need help with.";
  for (const key of Object.keys(limits) as (keyof Enquiry)[])
    if (data[key].length > limits[key]) errors[key] = `Keep this under ${limits[key]} characters.`;
  return { data, errors };
}

/** The enquiry as a WhatsApp message. Empty fields are left out. */
export function enquiryMessage(data: Enquiry) {
  const service = enquiryServices.find((s) => s.id === data.service)?.name;
  const lines = [["Service", service], ["Name", data.name], ["Phone", data.phone], ["Email", data.email], ["Car", data.vehicle], ["Preferred time", data.when], ["Message", data.message]];
  return ["Hello Carepit Pro, I have an enquiry.", ...lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join("\n");
}
