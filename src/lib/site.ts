export const WHATSAPP_NUMBER = "923101132198";

export const whatsappLink = (
  message = "Hi Armaz Apparel, I'd like a quote for a custom apparel order.",
) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Machinery", to: "/machinery" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Start-Up", to: "/incubator" },
  { label: "About", to: "/about" },
] as const;

export const STATS = [
  "32 Years of Excellence",
  "4000+ Satisfied Clients",
  "Only 30 Piece MOQ",
  "10-15 Day Turnaround",
  "15 Years European Export Experience",
  "50 Skilled Workforce",
];

export type Testimonial = {
  name: string;
  quote: string;
  label?: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Ayyan Qureshi",
    label: "Brand owner",
    quote:
      "Had a solid run making jerseys with Armaz Apparel. They basically handled the whole process cutting, cropping, sublimation printing, stitching, and final packaging without charging high, they even sourced the fabric. What made it easy was how cooperative the team was the whole way through. They know their work and i didn't have to explain everything to them. It's rare to find a manufacturer that covers every single step under one roof at such an affordable rate while still being great to work with, Hats Off!",
  },
  {
    name: "Sana Qureshi",
    label: "Y2K label founder",
    quote:
      "We came in with a written brief and a moodboard, and they understood the direction quickly. The finished pieces still felt like our designs, not watered down.",
  },
  {
    name: "Hamza Ali",
    label: "Custom jersey client",
    quote:
      "The print, stitching, and fit stayed consistent across the whole batch. That can be hard to find on a smaller order, so we were really pleased with the result.",
  },
  {
    name: "Mariam Khan",
    label: "Boutique fashion brand",
    quote:
      "They kept us updated from the first sample right through to dispatch. We always knew where things stood, which made the whole process much less stressful.",
  },
  {
    name: "Usman Raza",
    label: "Export buyer",
    quote:
      "They helped us choose the right fabric and kept the costing clear. The finished garments also held up well in our export checks.",
  },
  {
    name: "Noor Fatima",
    label: "Startup founder",
    quote:
      "We were starting with a small budget and a small batch, but they gave our order the same care as a bigger one. The final pieces felt genuinely premium.",
  },
  {
    name: "Danish Ahmed",
    label: "Apparel distributor",
    quote:
      "The hoodies and cargos were well made, and they arrived neatly packed and ready for retail. It made a good impression right out of the box.",
  },
  {
    name: "Hira Shah",
    label: "Creative director",
    quote:
      "They picked up our visual direction quickly and helped us fine-tune a few details. The pieces feel current without being overworked.",
  },
];
