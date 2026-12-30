import type { TestimonialItem } from '@/types';

/**
 * Verified Nestoria Group investor and homebuyer testimonials.
 */
export const TESTIMONIALS_DATA: readonly TestimonialItem[] = [
  {
    id: 1,
    name: 'Mr. D P Kaushik',
    position: 'Manager, Human Resource Dept., Govt of India',
    rating: 5,
    quote:
      'Hello guys. If you are planning to buy some property, don’t waste your time, just dial Nestoria Group and let them do the rest. You just tell them what you need and sit relaxed. Trust me, you will get the perfect piece of property. I must say, one hundred percent satisfaction.',
  },
  {
    id: 2,
    name: 'Mr. Khargeswar Brahma',
    position: 'Ex. Army EME (Junior Commissioned Officer), Indian Army',
    rating: 5,
    quote:
      'I would really like to thank the team of Nestoria Group for helping me find the best option in Dholera SIR. They understood my requirements and presented me with the best investment option in the Dholera Smart City project. A big thanks to team Nestoria.',
  },
  {
    id: 3,
    name: 'Miss. Arti Nagpal',
    position: 'Bollywood Actor & Investor',
    rating: 4,
    quote:
      'It’s almost five years since I got a perfect place for my dream home through Nestoria. And I have recommended it to everyone looking for any type of property. Whenever my friends, relatives, or known ones ask me about property, my call goes to only Nestoria Group. And this confidence comes from the level of satisfaction we had.',
  },
  {
    id: 4,
    name: 'Mr. Charanjit Singh',
    position: '(Retd.) Manager, RBI',
    rating: 5,
    quote:
      'Now I am the owner of a fantastic property in Dholera Smart City. To be honest, I spent around seven months deciding and I was confused about investing in Dholera SIR. But then the Nestoria Group came to help and explained everything about the location in a transparent manner with appropriate investment options. It really helped me in the right decision-making.',
  },
  {
    id: 5,
    name: 'Mr. K. C. Anand',
    position: 'General Manager (Retd.), RBI',
    rating: 5,
    quote:
      'I only explained my requirements and budget to them, and the rest was taken care of by an excellent team at Nestoria. Showcasing only the best possible options really helped me save huge time and effort. Really professional.',
  },
  {
    id: 6,
    name: 'Mr. Dayananda Reddy',
    position: 'MLC Bengaluru & Founder of Dayananda Foundation',
    rating: 4,
    quote:
      'It is tedious and demanding to look for the right property while in a job. It needs effort and involves a risk of wrong selection, but Nestoria made it simple for me. It made my experience as comfortable as their property.',
  },
  {
    id: 7,
    name: 'Mr. Shahnawaz Choudhary',
    position: 'Director, Institute of Political Leadership & Political Trainer',
    rating: 5,
    quote:
      'As an NRI looking to invest in Indian real estate, I needed a trustworthy partner who could handle everything while I was abroad. Nestoria Group managed the entire process seamlessly—from property selection to legal documentation. Their virtual tours and detailed reports helped me make confident decisions without being physically present.',
  },
  {
    id: 8,
    name: 'Dr. Jasbir Singh Arora',
    position: 'International Trainer, Business Coach & Motivational Speaker',
    rating: 5,
    quote:
      'Nestoria Group is more than a real estate company. It’s a solution provider, working hard to provide you with the best options. It was a great experience with Nestoria to own the right property.',
  },
];

export const TESTIMONIALS_COPY = {
  eyebrow: 'Client Testimonials',
  heading: 'What Our Investors Say',
  description:
    'Feedback from homeowners, professionals, and global investors who partnered with Nestoria Group in Dholera SIR.',
} as const;
