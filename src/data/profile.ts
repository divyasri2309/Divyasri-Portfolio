export const profile = {
  name: "Divyasri Kankanala",
  title: "Data Analyst / ML Practitioner",
  location: "Beaumont, TX 77705",
  phone: "(409) 271-9851",
  email: "kankanaladivyasri23@gmail.com",
  linkedIn: "https://www.linkedin.com/in/divyasri-kankanala-699b3120b/",
  github: "https://github.com/divyasri2309",
  summary:
    "Data Analyst and Computer Science graduate student with experience building dashboards, cleaning large datasets, and developing machine learning models including fraud detection achieving 99.2% accuracy and published IEEE research. Skilled in Python, SQL, Tableau, Power BI, and statistical modeling.",
  education: [
    {
      degree: "M.S. Computer Science",
      date: "May 2025",
      gpa: "GPA 3.8/4.0",
    },
    {
      degree: "B.Tech Computer Science",
      date: "May 2023",
      gpa: "8.43/10",
    },
  ],
  experience: [
    {
      role: "Junior Data Analyst",
      company: "Solstice Solutions, Inc.",
      location: "Hartford, CT",
      date: "Sep 2025 - Present",
      highlights: [
        "Built Python/SQL pipelines for analytics insights",
        "Cleaned 10,000+ records; reduced manual validation by 35%",
        "Built interactive Tableau dashboards for KPI reporting",
        "Conducted EDA and presented trends to stakeholders",
      ],
    },
    {
      role: "Machine Learning Intern",
      company: "Indian Servers",
      location: "Vijayawada",
      date: "May 2022 - Jul 2022",
      highlights: [
        "Image classification on 5,000+ images; achieved 85% accuracy",
        "TensorFlow object detection: 82% precision",
        "OpenCV facial recognition; improved detection speed by 30%",
        "Presented findings to 8 engineers",
      ],
    },
    {
      role: "Data Science Intern",
      company: "1STOP.ai",
      location: "Bangalore",
      date: "Mar 2022 - May 2022",
      highlights: [
        "Churn prediction with 87% accuracy on 15,000+ records",
        "Feature engineering + cleaning; reduced prep time by 40%",
        "Delivered 3 forecasting models; improved quarterly projection accuracy by 25%",
        "Statistical analysis + hypothesis testing for recommendations",
      ],
    },
  ],
  skills: {
    "Programming & Analysis": [
      "Python",
      "R",
      "SAS",
      "SQL",
      "JavaScript",
      "Excel",
    ],
    "Visualization & BI": ["Tableau", "Power BI", "Interactive Dashboards"],
    "ML & Statistics": [
      "Scikit-learn",
      "Deep Learning",
      "A/B Testing",
      "Hypothesis Testing",
      "Regression",
      "Predictive Modelling",
      "SMOTE",
      "Model Evaluation (ROC, Precision, Recall, F1-score)",
    ],
    "Tools & Tech": [
      "Git",
      "GitHub",
      "Workday Reporting",
      "HTML",
      "CSS",
      "Bootstrap",
      "React.js",
    ],
  },
  projects: [
    {
      title: "Credit Card Fraud Detection",
      date: "Jan 2025 - May 2025",
      summary:
        "Built a fraud detection pipeline on 284,807 transactions with a 0.17% fraud rate, optimizing recall and false-negative reduction.",
      metrics: [
        "KNN achieved 99.2% accuracy; AUC 0.98",
        "SMOTE improved recall 61% -> 89%; reduced false negatives by 45%",
        "Standardization + feature engineering improved performance by 12%",
      ],
      tech: [
        "Python",
        "Scikit-learn",
        "SMOTE",
        "KNN",
        "Decision Tree",
        "Logistic Regression",
      ],
    },
    {
      title: "Five-Year Financial Analysis of Leading Fast-Food Chains",
      date: "Aug 2024 - Dec 2024",
      summary:
        "Analyzed SEC EDGAR 10-K filings to compare McDonald's and Chipotle performance across 50+ metrics.",
      metrics: [
        "50+ metrics across 10 tables; 1,000+ rows",
        "6 dashboards for $200B+ revenue trends",
        "Chipotle 15% YoY growth vs McDonald's 3%",
        "Cost ratio insight: 30% vs 28%; projected $2M annual savings recommendation",
      ],
      tech: ["Tableau", "Power BI", "Excel", "Financial Modelling"],
    },
    {
      title: "Age and Gender Prediction using Gated Residual Attention Network",
      date: "Aug 2022 - Dec 2022",
      summary:
        "Developed a gated residual attention network on UTKFace to improve age and gender prediction performance.",
      metrics: [
        "UTKFace 23,000+ images",
        "92% age prediction accuracy; 98% gender classification accuracy",
        "Reduced MAE 5.2 -> 4.3 years (18% improvement)",
        "GPU training 48 hours / 100 epochs; augmentation improved generalization by 15%",
      ],
      tech: ["Python", "TensorFlow", "CNN", "Computer Vision"],
    },
    {
      title: "Traffic Signal Timing via Deep Reinforcement Learning",
      date: "Dates as provided",
      summary:
        "Applied Q-learning to optimize traffic signal timing in simulation scenarios.",
      metrics: [
        "Reduced average wait time by 35% in simulation",
        "Trained on 10,000+ scenarios; convergence after 500 episodes",
        "28% throughput improvement; 40% congestion reduction at peak",
      ],
      tech: ["Python", "TensorFlow", "Reinforcement Learning"],
    },
  ],
  publication: {
    title: "Age and Gender Prediction using Gated Residual Attention Network",
    venue: "IEEE 10th International Conference on Computing for Sustainable Global Development",
    year: "2023",
    doi: "https://ieeexplore.ieee.org/document/10169205",
    authors: "Kankanala, D.S., et al.",
  },
  certifications: [
    {
      name: "AWS Academy Graduate",
      issuer: "AWS Academy Cloud Foundations",
    },
    {
      name: "Data Analytics with Python",
      issuer: "NPTEL",
    },
    {
      name: "Data Science Internship Completion",
      issuer: "1stop.ai",
    },
  ],
};
