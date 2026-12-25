export interface Link {
  label: string;
  url: string;
}

export interface FeaturedProject {
  figure: "rag" | "birds" | "transformer";
  title: string;
  summary: string;
  details: string[];
  tech: { name: string; icon: string }[];
  links: Link[];
}

const gh = "https://github.com/pavanpajjuri";

export const featured: FeaturedProject[] = [
  {
    figure: "rag",
    title: "Resume Q&A agent",
    summary:
      "A chatbot that answers recruiters’ questions about uploaded resumes, grounded in what the documents say.",
    details: [
      "A LangGraph agent decides when to search the documents and when to reply directly, and remembers the conversation.",
      "Resumes are split by section before chunking, so education, experience and projects stay separate in search.",
    ],
    tech: [
      { name: "LangGraph", icon: "simple-icons:langgraph" },
      { name: "LangChain", icon: "logos:langchain-icon" },
      { name: "OpenAI", icon: "logos:openai-icon" },
      { name: "Gradio", icon: "simple-icons:gradio" },
    ],
    links: [
      { label: "Live demo", url: "https://huggingface.co/spaces/pavanpaj/resume_qa_bot_v2" },
      { label: "Code", url: `${gh}/RAG_Resume_Chatbot` },
    ],
  },
  {
    figure: "birds",
    title: "Text-to-image GAN, from training to deployment",
    summary:
      "A conditional GAN that generates bird images from written descriptions, then served from an AWS SageMaker endpoint.",
    details: [
      "Trained in PyTorch for 200 epochs on the CUB-200-2011 birds dataset, reaching an Inception Score of 4.2 and an FID of 121.",
      "Packaged the model for S3 and SageMaker inference, and documented the permission, memory and timeout problems I solved on the way.",
    ],
    tech: [
      { name: "PyTorch", icon: "logos:pytorch-icon" },
      { name: "AWS SageMaker", icon: "logos:aws" },
      { name: "S3", icon: "logos:aws-s3" },
    ],
    links: [
      { label: "Model code", url: `${gh}/Text-to-Image-GAN-from-scratch` },
      { label: "Deployment", url: `${gh}/End-to-End-AWS-SageMaker-Deployment-for-Text-to-Image-GAN` },
    ],
  },
  {
    figure: "transformer",
    title: "Transformer from scratch",
    summary:
      "An English-to-German translation model written from the ground up in PyTorch, following “Attention Is All You Need”.",
    details: [
      "Implements multi-head attention, the encoder and decoder, masking and the training loop, trained on Multi30k.",
      "Uses layer normalization before each block and learned positional embeddings in place of the paper’s originals.",
    ],
    tech: [
      { name: "Python", icon: "logos:python" },
      { name: "PyTorch", icon: "logos:pytorch-icon" },
    ],
    links: [{ label: "Code", url: `${gh}/Transformers-from-scratch` }],
  },
];

export const more: { title: string; summary: string; url: string }[] = [
  {
    title: "Optimizers from scratch",
    summary: "SGD, momentum, Adagrad, RMSProp and Adam, implemented and explained with plots.",
    url: `${gh}/Optimizers-from-Scratch`,
  },
  {
    title: "GAN from scratch",
    summary: "An image generator trained on CIFAR‑10 in PyTorch.",
    url: `${gh}/GAN-from-scratch`,
  },
  {
    title: "LLM fine-tuning labs",
    summary: "DeepLearning.AI coursework: FLAN-T5 summarization with LoRA, and detoxification with PPO.",
    url: `${gh}/Fine-Tuning-Large-Language-Models-for-Conversational-AI`,
  },
  {
    title: "ML algorithms from scratch",
    summary: "Decision trees, random forests, SVM, AdaBoost, k-means, PCA and more, each written from scratch.",
    url: `${gh}/ml-algos-from-scratch`,
  },
  {
    title: "Airline satisfaction database",
    summary: "A relational database for passenger feedback, flight details and ratings.",
    url: `${gh}/airline-passenger-satisfaction`,
  },
];
