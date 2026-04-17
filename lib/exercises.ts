export type Exercise = {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

export const EXERCISES: Exercise[] = [
  {
    prompt: "She ___ to the gym every morning.",
    options: ["go", "goes", "going", "gone"],
    answer: 1,
    explanation: "Simple present, third person singular needs the -s: 'goes'.",
  },
  {
    prompt: "I ___ never been to Japan.",
    options: ["has", "have", "am", "did"],
    answer: 1,
    explanation: "Present perfect with 'I' uses 'have' + past participle.",
  },
  {
    prompt: "If I ___ rich, I would travel the world.",
    options: ["am", "was", "were", "be"],
    answer: 2,
    explanation: "Second conditional uses 'were' for all subjects in formal English.",
  },
  {
    prompt: "This book is ___ than the other one.",
    options: ["interesting", "more interesting", "most interesting", "interestinger"],
    answer: 1,
    explanation: "Long adjectives form the comparative with 'more'.",
  },
  {
    prompt: "Where ___ you born?",
    options: ["are", "did", "were", "have"],
    answer: 2,
    explanation: "'To be born' uses the past of 'to be': 'were' for 'you'.",
  },
  {
    prompt: "I'm looking forward ___ you soon.",
    options: ["to see", "seeing", "to seeing", "see"],
    answer: 2,
    explanation: "'Look forward to' is followed by a gerund: 'to seeing'.",
  },
  {
    prompt: "She's the woman ___ lives next door.",
    options: ["which", "who", "whose", "what"],
    answer: 1,
    explanation: "'Who' refers to people as the subject of a relative clause.",
  },
  {
    prompt: "By next year, I ___ here for ten years.",
    options: ["will work", "will be working", "will have worked", "work"],
    answer: 2,
    explanation: "Future perfect: 'will have' + past participle for an action completed by a point in the future.",
  },
  {
    prompt: "There isn't ___ milk left.",
    options: ["some", "any", "a", "many"],
    answer: 1,
    explanation: "In negative sentences we use 'any' with uncountable nouns.",
  },
  {
    prompt: "He suggested ___ a break.",
    options: ["to take", "taking", "take", "taken"],
    answer: 1,
    explanation: "'Suggest' is followed by the gerund (-ing form).",
  },
];
