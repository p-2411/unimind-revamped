// A TypeScript type describing ONE testimonial
export type Testimonial = {
  name: string;
  course: string;
  quote: string;
  rating: number; // e.g. 5 means 5/5
};

// An array of testimonials
export const testimonials: Testimonial[] = [
  {
    name: "Student One",
    course: "ANU – Computer Science",
    quote: "UniMind stopped my doom-scrolling from nuking my grades.",
    rating: 5,
  },
  {
    name: "Student Two",
    course: "UNSW – Law",
    quote: "It forces me to actually recall content before I hit socials.",
    rating: 4,
  },
  // add up to 10 real ones later
];
