export interface Job {
  title: string;
  company: string;
  url: string;
  dates: string;
  location: string;
  logo: "paypal" | "samsung" | "ecell";
  // Headline numbers. They count up when the card scrolls into view.
  stats: { prefix?: string; value: number; suffix?: string; label: string }[];
  points: string[];
}

// Newest first. Add a new job at the top of this list.
export const jobs: Job[] = [
  {
    title: "Machine Learning Engineer",
    company: "PayPal",
    url: "https://www.paypal.com",
    dates: "Jan 2021 – Jan 2024",
    location: "Hyderabad, India",
    logo: "paypal",
    stats: [
      { value: 50, suffix: "+", label: "global merchants" },
      { prefix: "$", value: 2, suffix: "M", label: "in revenue" },
      { value: 67, suffix: "%", label: "fraud precision, up from 55%" },
      { value: 40, suffix: "%", label: "less query time" },
    ],
    points: [
      "Designed and deployed fraud detection models for 50+ global merchants using decision trees and anomaly detection, cutting losses and building $2M in revenue.",
      "Raised fraud rejection precision from 55% to 67% on 250K+ transactions with TabNet, using LIME and SHAP to explain the model’s decisions.",
      "Built the pipeline for data extraction, analysis and feature engineering from Cassandra, reducing query time by 40%.",
      "Automated Tableau reporting on real-time payment volumes to catch fraud earlier, increasing merchant retention by 70%.",
    ],
  },
  {
    title: "Machine Learning Intern",
    company: "Samsung R&D Institute",
    url: "https://www.samsung.com",
    dates: "May 2020 – Jul 2020",
    location: "Noida, India",
    logo: "samsung",
    stats: [
      { value: 30, suffix: "%", label: "better accuracy" },
      { value: 20, suffix: "%", label: "more engagement" },
      { value: 100, suffix: "K+", label: "chatbot users" },
    ],
    points: [
      "Combined CNN image embeddings with knowledge graphs in a recommendation system, improving accuracy by 30% and user engagement by 20%.",
      "Developed a path-based KPRN recommender that reached a Precision@10 of 0.086 on MovieLens 1M.",
      "Integrated the model into Samsung’s chatbot, improving response relevance by 20% for 100K+ users.",
    ],
  },
  {
    title: "Manager and Strategist",
    company: "Entrepreneurship Cell, IIT Madras",
    url: "https://www.ecell.iitm.ac.in/",
    dates: "Jul 2017 – May 2019",
    location: "Volunteer, Chennai, India",
    logo: "ecell",
    stats: [{ value: 30, suffix: "+", label: "startups and investors" }],
    points: [
      "Worked with startups and investors to expand funding and support for new founders.",
      "Organized workshops, networking events and mentorship programs with industry leaders.",
    ],
  },
];
