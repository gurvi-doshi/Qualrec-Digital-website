// Form definitions shared by the front end (labels/options) and the API (validation + email).
import { services } from "@/data/services";
import { allBudgets, currencies, quoteServices } from "@/data/pricing";

export const serviceOptions = [...services.map((s) => s.title), "Not sure yet"];

export const contactSchema = {
  name: { label: "Name", required: true, max: 100 },
  email: { label: "Business email", type: "email", required: true, max: 150 },
  company: { label: "Company name", required: true, max: 120 },
  website: { label: "Website", type: "url", max: 200 },
  country: { label: "Country", required: true, max: 80 },
  service: { label: "Service you need", required: true, options: serviceOptions },
  message: { label: "Requirements", required: true, max: 3000 },
  consent: {
    label: "Consent",
    type: "checkbox",
    required: true,
    message: "Please agree to the Privacy Policy so we can reply.",
  },
};

export const quoteSchema = {
  name: { label: "Name", required: true, max: 100 },
  email: { label: "Business email", type: "email", required: true, max: 150 },
  company: { label: "Company name", required: true, max: 120 },
  budget: { label: "Budget range", required: true, options: allBudgets, message: "Please choose a budget range." },
  services: {
    label: "Services needed",
    type: "multi",
    required: true,
    options: quoteServices,
    message: "Please choose at least one service.",
  },
  currency: { label: "Currency viewed", options: currencies.map((c) => c.code) },
  message: { label: "Message", max: 3000 },
  consent: {
    label: "Consent",
    type: "checkbox",
    required: true,
    message: "Please agree to the Privacy Policy so we can reply.",
  },
};

export const auditSchema = {
  name: { label: "Name", required: true, max: 100 },
  email: { label: "Business email", type: "email", required: true, max: 150 },
  website: { label: "Website address", type: "url", required: true, max: 200 },
  country: { label: "Country", required: true, max: 80 },
  consent: {
    label: "Consent",
    type: "checkbox",
    required: true,
    message: "Please agree to the Privacy Policy so we can send your audit.",
  },
};
