export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
}

/**
 * Sample testimonials tied to the kinds of businesses served.
 * Replace with real client quotes as you collect them.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "The booking page looks amazing and clients love how easy it is — they pick a time and it lands straight in our WhatsApp. It made running the business so much smoother.",
    name: "Salon Owner",
    role: "Beauty & Grooming",
    company: "Booking Platform",
    initials: "BP",
  },
  {
    quote:
      "My online store finally feels like a real brand. The storefront is beautiful and the admin panel makes managing products and orders effortless.",
    name: "Brand Owner",
    role: "Online Retail",
    company: "E-commerce Store",
    initials: "ES",
  },
  {
    quote:
      "Everything for the gym is in one place now — members, payments, check-ins and reports. It replaced three tools we used to juggle every day.",
    name: "Gym Manager",
    role: "Fitness Center",
    company: "Gym Platform",
    initials: "GP",
  },
  {
    quote:
      "Working directly with the developer meant fast answers and exactly what we asked for. Delivered on time, in Arabic and English, and fully handed over.",
    name: "Business Owner",
    role: "Real Estate",
    company: "Property Platform",
    initials: "RE",
  },
];
