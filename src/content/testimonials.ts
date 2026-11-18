import type { Testimonial } from "./types";

// Real testimonials only, with the person's permission. The section is hidden
// while this list is empty, so nothing placeholder can ship.
//
// Example shape:
// { quote: "…", name: "Full name", role: "Operations manager", business: "Business name" }
export const testimonials: Testimonial[] = [];
