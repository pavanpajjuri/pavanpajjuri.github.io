// Icons come from the "logos" and "simple-icons" sets: https://icon-sets.iconify.design
export const skills: { name: string; icon: string; color?: string }[] = [
  { name: "Python", icon: "logos:python" },
  { name: "PyTorch", icon: "logos:pytorch-icon" },
  { name: "TensorFlow", icon: "logos:tensorflow" },
  { name: "Keras", icon: "simple-icons:keras", color: "#d00000" },
  { name: "LangChain", icon: "logos:langchain-icon" },
  { name: "LangGraph", icon: "simple-icons:langgraph", color: "#1c3c3c" },
  { name: "Hugging Face", icon: "logos:hugging-face-icon" },
  { name: "OpenAI", icon: "logos:openai-icon" },
  { name: "AWS", icon: "logos:aws" },
  { name: "PySpark", icon: "simple-icons:apachespark", color: "#e25a1c" },
  { name: "PostgreSQL", icon: "logos:postgresql" },
  { name: "Cassandra", icon: "logos:cassandra" },
  { name: "R", icon: "logos:r-lang" },
  { name: "Tableau", icon: "logos:tableau-icon" },
  { name: "Power BI", icon: "logos:microsoft-power-bi" },
  { name: "Gradio", icon: "simple-icons:gradio", color: "#f97700" },
];

export const strengths = [
  "Machine learning and deep learning, from fraud detection to recommendation systems and computer vision.",
  "LLM applications: retrieval, agents and grounded question answering.",
  "End-to-end pipelines, from data extraction to deployment on AWS.",
  "Dashboards and explainable models that help teams make decisions.",
];

export const education: {
  school: string;
  url: string;
  degree: string;
  dates: string;
  logo: "ub" | "iitm";
  points: string[];
}[] = [
  {
    school: "University at Buffalo, SUNY",
    url: "https://www.buffalo.edu/",
    degree: "M.S. in Data Science",
    dates: "2024 – 2025",
    logo: "ub",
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
    logo: "iitm",
    points: [
      "Thesis: 3D vision-based navigation using deep reinforcement learning, advised by Dr. V. Srinivasa Chakravarthy.",
      "Graduate Teaching Assistant for Applied Programming Lab (Python).",
    ],
  },
];

export const certifications: { title: string; by: string; logo: "stanford" | "deeplearning" | "ibm" }[] = [
  { title: "Machine Learning", by: "Stanford, Andrew Ng", logo: "stanford" },
  { title: "Deep Learning", by: "DeepLearning.AI, Andrew Ng", logo: "deeplearning" },
  { title: "Data Science", by: "IBM, Alex Aklson", logo: "ibm" },
];

export const writing: { title: string; outlet: string; date: string; url: string }[] = [
  {
    title: "Optimization Algorithms in Deep Learning from Scratch",
    outlet: "Medium",
    date: "2025-02-18",
    url: "https://medium.com/@pavan.pajjuri99/optimization-algorithms-in-deep-learning-from-scratch-e1395898a4b6",
  },
];
