export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "SQL", "R"] },
  { group: "Machine learning", items: ["PyTorch", "TensorFlow", "Keras", "TabNet", "SHAP", "LIME"] },
  { group: "LLM applications", items: ["LangGraph", "LangChain", "Hugging Face", "Chroma"] },
  { group: "Data and cloud", items: ["AWS SageMaker", "PySpark", "PostgreSQL", "Cassandra"] },
  { group: "Visualization", items: ["Tableau", "Power BI"] },
];

export const education: {
  school: string;
  url: string;
  degree: string;
  dates: string;
  points: string[];
}[] = [
  {
    school: "University at Buffalo, SUNY",
    url: "https://www.buffalo.edu/",
    degree: "M.S. in Data Science",
    dates: "2024 – 2025",
    points: [
      "Graduated with a 4.0/4.0 GPA, focusing on deep learning, computer vision and NLP.",
      "Graduate Teaching Assistant for Data Management and Query Language.",
    ],
  },
  {
    school: "Indian Institute of Technology Madras",
    url: "https://www.iitm.ac.in/",
    degree: "B.Tech. and M.Tech. in Electrical Engineering",
    dates: "2016 – 2021",
    points: [
      "Thesis: 3D vision-based navigation using deep reinforcement learning, advised by Dr. V. Srinivasa Chakravarthy.",
      "Graduate Teaching Assistant for Applied Programming Lab (Python).",
      "Manager and Strategist at the Entrepreneurship Cell (2017 – 2019), working with 30+ startups and investors.",
    ],
  },
];

export const certifications =
  "Machine Learning (Stanford, Andrew Ng), Deep Learning (DeepLearning.AI) and Data Science (IBM).";

export const writing: { title: string; outlet: string; date: string; url: string }[] = [
  {
    title: "Optimization Algorithms in Deep Learning from Scratch",
    outlet: "Medium",
    date: "2025-02-18",
    url: "https://medium.com/@pavan.pajjuri99/optimization-algorithms-in-deep-learning-from-scratch-e1395898a4b6",
  },
];
