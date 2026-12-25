/* Change this file to get your personal Porfolio */

// Website related settings
const settings = {
  isSplash: false, // Change this to false if you don't want Splash screen.
};

//SEO Related settings
const seo = {
  title: "Pavan Pajjuri | Machine Learning Engineer",
  description:
    "Pavan Pajjuri is a senior machine learning engineer at Comcast, previously at PayPal, working on customer value, churn, forecasting and fraud detection models.",
  og: {
    title: "Pavan Pajjuri Portfolio",
    type: "website",
    url: "https://pavanpajjuri.github.io/",
  },
};

//Home Page
const greeting = {
  title: "Pavan Pajjuri",
  logo_name: "Pavan Pajjuri",
  // nickname: "layman_brother",
  // Each entry is one line under the name: bold part, then the rest.
  highlights: [
    ["Senior ML Engineer", "at Comcast, 1.5 years"],
    ["M.S. Data Science", "from University at Buffalo"],
    ["ML Engineer", "at PayPal, 3 years"],
    ["B.Tech. & M.Tech.", "from IIT Madras"],
  ],
  // To update the resume, replace this file in the public folder.
  resumeLink: `${process.env.PUBLIC_URL}/Pavan_Pajjuri_Resume.pdf`,
  portfolio_repository: "https://github.com/pavanpajjuri",
  githubProfile: "https://github.com/pavanpajjuri",
};

const socialMediaLinks = [
  /* Your Social Media Link */
  // github: "https://github.com/ashutosh1919",
  // linkedin: "https://www.linkedin.com/in/ashutosh-hathidara-88710b138/",
  // gmail: "ashutoshhathidara98@gmail.com",
  // gitlab: "https://gitlab.com/ashutoshhathidara98",
  // facebook: "https://www.facebook.com/laymanbrother.19/",
  // twitter: "https://twitter.com/ashutosh_1919",
  // instagram: "https://www.instagram.com/layman_brother/"

  {
    name: "Github",
    link: "https://github.com/pavanpajjuri",
    fontAwesomeIcon: "fa-github", // Reference https://fontawesome.com/icons/github?style=brands
    backgroundColor: "#181717", // Reference https://simpleicons.org/?q=github
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/pavanpaj/",
    fontAwesomeIcon: "fa-linkedin-in", // Reference https://fontawesome.com/icons/linkedin-in?style=brands
    backgroundColor: "#0077B5", // Reference https://simpleicons.org/?q=linkedin
  },
  // {
  //   name: "YouTube",
  //   link: "https://youtube.com/c/DevSense19",
  //   fontAwesomeIcon: "fa-youtube", // Reference https://fontawesome.com/icons/youtube?style=brands
  //   backgroundColor: "#FF0000", // Reference https://simpleicons.org/?q=youtube
  // },
  {
    name: "Gmail",
    link: "mailto:pavan.pajjuri99@gmail.com",
    fontAwesomeIcon: "fa-google", // Reference https://fontawesome.com/icons/google?style=brands
    backgroundColor: "#D14836", // Reference https://simpleicons.org/?q=gmail
  },
  {
    name: "X-Twitter",
    link: "https://x.com/pavanpaj",
    iconName: "simple-icons:x",
    backgroundColor: "#000000", // Reference https://simpleicons.org/?q=x
  },
  // {
  //   name: "Facebook",
  //   link: "https://www.facebook.com/laymanbrother.19/",
  //   fontAwesomeIcon: "fa-facebook-f", // Reference https://fontawesome.com/icons/facebook-f?style=brands
  //   backgroundColor: "#1877F2", // Reference https://simpleicons.org/?q=facebook
  // },
  // {
  //   name: "Instagram",
  //   link: "https://www.instagram.com/layman_brother/",
  //   fontAwesomeIcon: "fa-instagram", // Reference https://fontawesome.com/icons/instagram?style=brands
  //   backgroundColor: "#E4405F", // Reference https://simpleicons.org/?q=instagram
  // },
];

const skills = {
  data: [
    {
      title: "Machine Learning & AI",
      fileName: "DataScienceImg",
      skills: [
        {
          title: "Machine Learning",
          lines: [
            "Pricing, revenue and customer value models across 26M+ accounts at Comcast.",
            "Explainable fraud detection models for 50+ global merchants at PayPal.",
          ],
        },
        {
          title: "Deep Learning",
          lines: [
            "Transformers, GANs and computer vision models built in PyTorch.",
          ],
        },
        {
          title: "LLM Applications",
          lines: ["Retrieval, agents and grounded question answering."],
        },
        {
          title: "End-to-End ML Pipelines",
          lines: [
            "From raw data and feature engineering to training and deployment on AWS.",
          ],
        },
      ],
      // Each icon has to exist in src/assets/icons.json.
      softwareSkills: [
        {
          skillName: "Python",
          fontAwesomeClassname: "logos:python",
        },
        {
          skillName: "PyTorch",
          fontAwesomeClassname: "logos:pytorch-icon",
        },
        {
          skillName: "TensorFlow",
          fontAwesomeClassname: "logos:tensorflow",
        },
        {
          skillName: "Keras",
          fontAwesomeClassname: "simple-icons:keras",
          style: { color: "#D00000" },
        },
        {
          skillName: "LangChain",
          fontAwesomeClassname: "logos:langchain-icon",
        },
        {
          skillName: "LangGraph",
          fontAwesomeClassname: "simple-icons:langgraph",
          style: { color: "#1C3C3C" },
        },
        {
          skillName: "Hugging Face",
          fontAwesomeClassname: "logos:hugging-face-icon",
        },
        {
          skillName: "OpenAI",
          fontAwesomeClassname: "logos:openai-icon",
        },
        {
          skillName: "AWS",
          fontAwesomeClassname: "logos:aws",
        },
        {
          skillName: "PySpark",
          fontAwesomeClassname: "simple-icons:apachespark",
          style: { color: "#E25A1C" },
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "logos:postgresql",
        },
        {
          skillName: "Cassandra",
          fontAwesomeClassname: "logos:cassandra",
        },
        {
          skillName: "R",
          fontAwesomeClassname: "logos:r-lang",
        },
        {
          skillName: "Tableau",
          fontAwesomeClassname: "logos:tableau-icon",
        },
        {
          skillName: "Power BI",
          fontAwesomeClassname: "logos:microsoft-power-bi",
        },
        {
          skillName: "Gradio",
          fontAwesomeClassname: "simple-icons:gradio",
          style: { color: "#F97700" },
        },
      ],
    },
  ],
};

// Education Page
// const competitiveSites = {
//   competitiveSites: [
//     {
//       siteName: "LeetCode",
//       iconifyClassname: "simple-icons:leetcode",
//       style: {
//         color: "#F79F1B",
//       },
//       profileLink: "https://leetcode.com/layman_brother/",
//     },
//     {
//       siteName: "HackerRank",
//       iconifyClassname: "simple-icons:hackerrank",
//       style: {
//         color: "#2EC866",
//       },
//       profileLink: "https://www.hackerrank.com/layman_brother",
//     },
//     {
//       siteName: "Codechef",
//       iconifyClassname: "simple-icons:codechef",
//       style: {
//         color: "#5B4638",
//       },
//       profileLink: "https://www.codechef.com/users/ashutosh_1919",
//     },
//     {
//       siteName: "Codeforces",
//       iconifyClassname: "simple-icons:codeforces",
//       style: {
//         color: "#1F8ACB",
//       },
//       profileLink: "http://codeforces.com/profile/layman_brother",
//     },
//     {
//       siteName: "Hackerearth",
//       iconifyClassname: "simple-icons:hackerearth",
//       style: {
//         color: "#323754",
//       },
//       profileLink: "https://www.hackerearth.com/@ashutosh391",
//     },
//     {
//       siteName: "Kaggle",
//       iconifyClassname: "simple-icons:kaggle",
//       style: {
//         color: "#20BEFF",
//       },
//       profileLink: "https://www.kaggle.com/laymanbrother",
//     },
//   ],
// };

const degrees = {
  degrees: [
    {
      title: "University at Buffalo, SUNY",
      subtitle: "M.S. in Data Science",
      logo_path: "ub_logo.png",
      alt_name: "University at Buffalo",
      duration: "2024 - 2025",
      descriptions: [
        "Graduated with a 4.0/4.0 GPA, focusing on deep learning, computer vision and NLP.",
        "Graduate Teaching Assistant for Data Management and Query Language.",
      ],
      website_link: "https://www.buffalo.edu/",
    },
    {
      title: "Indian Institute of Technology Madras (IIT Madras)",
      subtitle: "B.Tech. & M.Tech. in Electrical Engineering",
      logo_path: "iitm_logo.png",
      alt_name: "IIT Madras",
      duration: "2016 - 2021",
      descriptions: [
        "Thesis: 3D vision-based navigation using deep reinforcement learning, advised by Dr. V. Srinivasa Chakravarthy.",
        "Graduate Teaching Assistant for Applied Programming Lab (Python).",
      ],
      website_link: "https://www.iitm.ac.in/",
    },
  ],
};

const certifications = {
  certifications: [
    {
      title: "Machine Learning",
      subtitle: "- Andrew Ng",
      logo_path: "stanford_logo.png",
      // certificate_link:
      //   "https://www.coursera.org/account/accomplishments/verify/22MTSSC5WDTM",
      alt_name: "Stanford University",
      color_code: "#8C151599",
    },
    {
      title: "Deep Learning",
      subtitle: "- Andrew Ng",
      logo_path: "deeplearning_ai_logo.png",
      // certificate_link:
      //   "https://www.coursera.org/account/accomplishments/specialization/H8CPSFXAJD2G",
      alt_name: "deeplearning.ai",
      color_code: "#00000099",
    },
    // {
    //   title: "ML on GCP",
    //   subtitle: "- GCP Training",
    //   logo_path: "google_logo.png",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/specialization/EB4VJARK8647",
    //   alt_name: "Google",
    //   color_code: "#0C9D5899",
    // },
    {
      title: "Data Science",
      subtitle: "- Alex Aklson",
      logo_path: "ibm_logo.png",
      // certificate_link:
      //   "https://www.coursera.org/account/accomplishments/specialization/PLEAPCSJBZT5",
      alt_name: "IBM",
      color_code: "#1F70C199",
    },
    // {
    //   title: "Big Data",
    //   subtitle: "- Kim Akers",
    //   logo_path: "microsoft_logo.png",
    //   certificate_link:
    //     "https://drive.google.com/file/d/164zKCFOsI4vGqokc-Qj-e_D00kLDHIrG/view",
    //   alt_name: "Microsoft",
    //   color_code: "#D83B0199",
    // },
    // {
    //   title: "Advanced Data Science",
    //   subtitle: "- Romeo Kienzler",
    //   logo_path: "ibm_logo.png",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/verify/BH2T9BRU87BH",
    //   alt_name: "IBM",
    //   color_code: "#1F70C199",
    // },
    // {
    //   title: "Advanced ML on GCP",
    //   subtitle: "- GCP Training",
    //   logo_path: "google_logo.png",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/verify/5JZZM7TNQ2AV",
    //   alt_name: "Google",
    //   color_code: "#0C9D5899",
    // },
    // {
    //   title: "DL on Tensorflow",
    //   subtitle: "- Laurence Moroney",
    //   logo_path: "deeplearning_ai_logo.png",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/verify/6T4DCUGNK8J8",
    //   alt_name: "deeplearning.ai",
    //   color_code: "#00000099",
    // },
    // {
    //   title: "Fullstack Development",
    //   subtitle: "- Jogesh Muppala",
    //   logo_path: "coursera_logo.png",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/certificate/NRANJA66Y2YA",
    //   alt_name: "Coursera",
    //   color_code: "#2A73CC",
    // },
    // {
    //   title: "Kuberenetes on GCP",
    //   subtitle: "- Qwiklabs",
    //   logo_path: "gcp_logo.png",
    //   certificate_link:
    //     "https://google.qwiklabs.com/public_profiles/e4d5a92b-faf6-4679-a70b-a9047c0cd750",
    //   alt_name: "GCP",
    //   color_code: "#4285F499",
    // },
    // {
    //   title: "Cryptography",
    //   subtitle: "- Saurabh Mukhopadhyay",
    //   logo_path: "nptel_logo.png",
    //   certificate_link:
    //     "https://drive.google.com/open?id=1z5ExD_QJVdU0slLkp8CBqSF3-C3g-ro_",
    //   alt_name: "NPTEL",
    //   color_code: "#FFBB0099",
    // },
    // {
    //   title: "Cloud Architecture",
    //   subtitle: "- Qwiklabs",
    //   logo_path: "gcp_logo.png",
    //   certificate_link:
    //     "https://google.qwiklabs.com/public_profiles/5fab4b2d-be6f-408c-8dcb-6d3b58ecb4a2",
    //   alt_name: "GCP",
    //   color_code: "#4285F499",
    // },
  ],
};

// Experience Page
const experience = {
  title: "Experience",
  subtitle: "4.5+ Years of Experience",
  description:
    "Machine learning at Comcast, PayPal and Samsung R&D, from pricing decisions to fraud detection.",
  header_image_path: "experience.svg",
  // Text between ** and ** in the descriptions is shown in bold.
  sections: [
    {
      title: "Work",
      work: true,
      experiences: [
        {
          title: "Senior Machine Learning Engineer",
          company: "Comcast",
          company_url: "https://corporate.comcast.com",
          logo_path: "comcast_logo.png",
          duration: "Jul 2025 - Present",
          location: "Philadelphia, USA",
          stats: [
            { value: "$10M+", label: "projected loss exposed" },
            { value: "26M+", label: "accounts covered" },
            { value: "Within 1%", label: "of actual monthly revenue" },
            { value: "5.3%", label: "less bill forecasting error" },
          ],
          description: [
            "**Drove senior leadership pricing decisions across 26M+ accounts** by **leading a 6-person team** to build a customer value engine that **exposed a projected $10M+ loss** in a deep new-customer discount.",
            "**Sized a –$3.4B to +$1.4B swing in projected five-year internet revenue** by building the forecasting pipeline across internet, video and mobile that senior leaders use for pricing and competitive planning.",
            "**Cut bill forecasting error by 5.3%** on 7.1M future customer-months with a LightGBM model that powers revenue and customer value projections.",
            "**Predicted monthly revenue within 1% and broadband subscribers within 2.5% of actuals** in out-of-time backtests, using customer-level models on 25M+ accounts and econometric models across 41 markets.",
          ],
          color: "#0879bf",
        },
        {
          title: "Machine Learning Engineer",
          company: "PayPal India",
          company_url: "https://www.paypal.com",
          logo_path: "paypal_logo.png",
          duration: "Jan 2021 - Jan 2024",
          location: "Hyderabad, India",
          stats: [
            { value: "50+", label: "global merchants" },
            { value: "$2M", label: "in revenue" },
            { value: "67%", label: "fraud precision, up from 55%" },
            { value: "40%", label: "less query time" },
          ],
          description: [
            "Designed and deployed fraud detection models for **50+ global merchants** using decision trees and anomaly detection, cutting losses and building **$2M in revenue**.",
            "Raised fraud rejection precision **from 55% to 67%** on **250K+ transactions** with TabNet, using LIME and SHAP to explain the model’s decisions.",
            "Built the pipeline for data extraction, analysis and feature engineering from Cassandra, **reducing query time by 40%**.",
            "Automated Tableau reporting on real-time payment volumes to catch fraud earlier, increasing **merchant retention by 70%**.",
          ],
          color: "#0879bf",
        },
      ],
    },
    {
      title: "Internship",
      experiences: [
        {
          title: "Machine Learning Intern",
          company: "Samsung R&D Institute",
          company_url: "https://www.samsung.com",
          logo_path: "samsung_logo.png",
          duration: "May 2020 - Jul 2020",
          location: "Noida, India",
          stats: [
            { value: "30%", label: "better accuracy" },
            { value: "20%", label: "more engagement" },
            { value: "100K+", label: "chatbot users" },
          ],
          description: [
            "Combined CNN image embeddings with knowledge graphs in a recommendation system, **improving accuracy by 30%** and **user engagement by 20%**.",
            "Developed a path-based KPRN recommender that reached a **Precision@10 of 0.086** on MovieLens 1M.",
            "Integrated the model into Samsung’s chatbot, improving **response relevance by 20%** for **100K+ users**.",
          ],
          color: "#4285F4",
        },
      ],
    },
    {
      title: "Volunteering",
      experiences: [
        {
          title: "Manager and Strategist",
          company: "Entrepreneurship Cell, IIT Madras",
          company_url: "https://www.ecell.iitm.ac.in/",
          logo_path: "ecell_logo.png",
          duration: "July 2017 - May 2019",
          location: "Chennai, India",
          stats: [{ value: "30+", label: "startups and investors" }],
          description: [
            "Worked with startups and investors to expand funding and support for new founders.",
            "Organized workshops, networking events and mentorship programs with industry leaders.",
          ],
          color: "#4285F4",
        },
      ],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  description:
    "Agents, generative models and transformers, built from the ground up and, where it counts, deployed.",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {
  title: "Publications",
  description: "Some of my published Articles, Blogs and Research.",
  avatar_image_path: "projects_image.svg",
};

const publications = {
  data: [
    {
      id: "optimization-algorithms-deep-learning",
      name: "Optimization Algorithms in Deep Learning from Scratch",
      createdAt: "2025-02-18T00:00:00Z",
      description: "Blog published on Medium",
      url:
        "https://medium.com/@pavan.pajjuri99/optimization-algorithms-in-deep-learning-from-scratch-e1395898a4b6",
    },
    // {
    //   id: "mdp-diffusion",
    //   name: "MDP-Diffusion",
    //   createdAt: "2023-09-19T00:00:00Z",
    //   description: "Blog published in Paperspace",
    //   url: "https://blog.paperspace.com/mdp-diffusion/",
    // },
    // {
    //   id: "consistency-models",
    //   name: "Consistency Models",
    //   createdAt: "2023-10-12T00:00:00Z",
    //   description: "Blog published in Paperspace",
    //   url: "https://blog.paperspace.com/consistency-models/",
    // },
  ],
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Contact Me",
    profile_image_path: "pavan.webp",
    description:
      "I’d love to hear from you. Email is the best way to reach me.",
  },
  // blogSection: {
  //   title: "Blogs",
  //   subtitle:
  //     "I like to document some of my experiences in professional career journey as well as some technical knowledge sharing.",
  //   link: "https://blogs.ashutoshhathidara.com/",
  //   avatar_image_path: "blogs_image.svg",
  // },
  // addressSection: {
  //   title: "Address",
  //   subtitle: "Saratoga Ave, San Jose, CA, USA 95129",
  //   locality: "San Jose",
  //   country: "USA",
  //   region: "California",
  //   postalCode: "95129",
  //   streetAddress: "Saratoga Avenue",
  //   avatar_image_path: "address_image.svg",
  //   location_map_link: "https://maps.app.goo.gl/NvYZqa34Wye4tpS17",
  // },
  phoneSection: {
    title: "",
    subtitle: "",
  },
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  // competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
};
