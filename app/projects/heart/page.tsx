
"use client";

import { LuClock, LuCreditCard, LuStore, LuTicket } from "react-icons/lu";
// import {
//   SiExpress,
//   SiNodedotjs,
//   SiRazorpay,
//   SiReact,
// } from "react-icons/si";
import {
  LuHeartPulse,
  LuScanSearch,
  LuBrain,
  LuActivity,
} from "react-icons/lu";

import ProjectDetail, { ProjectData } from "../CVR_Canteen/ProjectDetail";
// import ProjectDetail from "../AppointoHealth/ProjectDetail";

// import ProjectDetail, { ProjectData } from "./ProjectDetail";


const heartCardio: ProjectData = {
  title: "Heart Cardio Prediction System",
  subtitle: "Machine Learning · Deep Learning · Medical Image Classification",

  role: "Machine Learning Developer",
  duration: "Not specified",
  type: "AI-Powered Web Application",

  overview: [
    "The Heart Cardio Prediction System started as an exploration of how machine learning could be applied to heart disease prediction. The objective was to develop a system that could analyze medical data and images to identify patterns associated with heart disease. I began with traditional machine learning approaches, experimenting with different algorithms and gradually moving towards deep learning to improve prediction performance.",

    "As the project evolved, I explored multiple classification techniques and experimented with repeated model training to improve performance. I then moved towards Convolutional Neural Networks (CNNs) for medical image classification. One of the major improvements involved using U-Net-based image segmentation to isolate the heart region and suppress surrounding structures, including rib patterns, allowing the classification model to focus on more relevant image features.",

    "For the final approach, I experimented with DenseNet-121 to classify the processed medical images. The model achieved a reported test accuracy of over 99% on an 80/20 dataset split. I used Google Colab for model development and experimentation and Streamlit to build an interactive application for displaying prediction results."
  ],

  shots: [
    // Add screenshots when available.
    { src: "/projects/heart/hero.png", caption: "Prediction system homepage" },
    { src: "/projects/heart/confusion_matrix_2.png", caption: "Confusion Matrix" },
    { src: "/projects/heart/model1.png", caption: "U-Net heart-region segmentation" },
    { src: "/projects/heart/result1.png", caption: "DenseNet-121 classification results" },
    { src: "/projects/heart/result2.png", caption: "image file uploded" },
    { src: "/projects/heart/result3.png", caption: "Result Postive detected issue in heart" },
  ],

  tools: [
    {
      name: "Python",
      node: <span className="text-2xl font-bold">Py</span>,
      points: [
        "Implemented machine learning and deep learning workflows",
        "Used Python for image processing, model training and prediction"
      ],
    },
    {
      name: "Google Colab",
      node: <span className="text-xl font-bold">Colab</span>,
      points: [
        "Used cloud notebooks for model development and experimentation",
        "Trained and evaluated machine learning and deep learning models"
      ],
    },
    {
      name: "CNN",
      node: <span className="text-2xl font-bold">CNN</span>,
      points: [
        "Explored convolutional neural networks for medical image classification",
        "Experimented with image-based feature extraction and classification"
      ],
    },
    {
      name: "U-Net",
      node: <span className="text-2xl font-bold">U-Net</span>,
      points: [
        "Explored image segmentation to isolate the relevant heart region",
        "Applied segmentation to reduce surrounding structures in input images"
      ],
    },
    {
      name: "DenseNet-121",
      node: <span className="text-xl font-bold">121</span>,
      points: [
        "Implemented DenseNet-121 for medical image classification",
        "Trained the architecture using processed images for prediction"
      ],
    },
    {
      name: "Streamlit",
      node: <span className="text-xl font-bold">ST</span>,
      points: [
        "Built an interactive interface for the prediction system",
        "Connected trained models with a user-friendly application"
      ],
    },
  ],

  build: {
    intro:
      "I approached the project through continuous experimentation, starting with traditional machine learning and progressing towards deep learning. I evaluated different approaches, explored image preprocessing techniques and worked towards improving the classification model by focusing on relevant anatomical regions.",

    phases: [
      {
        name: "Initial ML Experiments",
        detail:
          "Started with traditional machine learning approaches to establish initial prediction baselines. Experimented with different algorithms and compared their performance on the available dataset.",
        weeks: 0
      },
      {
        name: "Classification & CNN Development",
        detail:
          "Explored additional classification techniques and CNN architectures. Experimented with repeated training and model optimization to improve prediction performance.",
        weeks: 0
      },
      {
        name: "U-Net Image Segmentation",
        detail:
          "Explored U-Net-based segmentation to isolate the heart region and suppress surrounding structures, including rib patterns, helping the classification model focus on relevant image features.",
        weeks: 0
      },
      {
        name: "DenseNet-121 & Deployment",
        detail:
          "Trained and evaluated DenseNet-121 using processed medical images. Integrated the trained model into an interactive Streamlit application to display prediction results.",
        weeks: 0
      },
    ],
  },

  features: [
    {
      title: "Heart Disease Prediction",
      Icon: LuHeartPulse,
      description:
        "Uses trained machine learning and deep learning models to analyze input data and generate experimental heart disease prediction results.",
    },
    {
      title: "U-Net Image Segmentation",
      Icon: LuScanSearch,
      description:
        "Explores image segmentation to isolate the heart region and suppress surrounding structures before classification.",
    },
    {
      title: "DenseNet-121 Classification",
      Icon: LuBrain,
      description:
        "Uses a DenseNet-121 deep learning architecture to learn image features and classify processed medical images.",
    },
    {
      title: "Interactive Prediction Interface",
      Icon: LuActivity,
      description:
        "Provides a Streamlit-based interface for submitting inputs and viewing model prediction results.",
    },
  ],

  learnings: [
    "Gained practical experience with traditional machine learning algorithms and classification techniques.",
    "Learned how convolutional neural networks extract features from medical images.",
    "Developed an understanding of U-Net-based image segmentation and medical image preprocessing.",
    "Gained hands-on experience implementing DenseNet-121 for image classification.",
    "Improved my understanding of model training, evaluation and iterative performance optimization.",
    "Learned to develop and integrate deep learning models into interactive applications using Streamlit."
  ],

  // Add actual project URLs when available.
  // liveHref: "https://your-live-site.com",
  // codeHref: "https://github.com/username/heart-cardio",
};


export default function CvrCanteenPage() {
  return <ProjectDetail project={heartCardio} />;
}
