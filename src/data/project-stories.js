// Editorial context complements the technical records in projects.js.
// Questions describe project objectives, not invented personal anecdotes.
export const projectStories = {
  icu: {
    question: 'A risk score is only the beginning. What makes it useful?',
    story: 'This capstone brings six-hour-ahead sepsis prediction together with explanations and retrieved evidence. XGBoost estimates risk; SHAP explains feature contributions; LangGraph coordinates the decision-support workflow.',
    result: 'The XGBoost evaluation reached 0.7944 ROC-AUC. DeepEval and guardrail checks cover the generated outputs. It is a research prototype, not a clinically validated system.',
    visual: 'icu',
  },
  'waiting-time': {
    question: 'Before predicting a wait, get the data contract right.',
    story: 'At Sehtana, I developed the path from dataset adapters and schema validation to a LightGBM waiting-time model. Patient-grouped splitting, configuration-driven features, and a frozen test set keep the evaluation reproducible.',
    result: 'Evaluated on 56,644 frozen test encounters, with SHAP analysis, MLflow tracking, and FastAPI inference. The emphasis is a repeatable prototype workflow, not a promise about live hospital waiting times.',
    visual: 'waiting-time',
  },
  referral: {
    question: 'The labels needed work before the models did.',
    story: 'The original four-specialty taxonomy covered 47.1% of 331 encounters. At UDST, I expanded it to 17 canonical specialties, resolved inconsistent labels, and compared classical ML with six LLM prompting strategies.',
    result: 'The revised taxonomy covers 90.9% of encounters. Evaluation includes macro and weighted F1, confusion matrices, parsing failures, and structured-output checks.',
  },
  disasterbench: {
    question: 'Same disaster. Different datasets. Incompatible labels.',
    story: 'Disaster imagery arrives with different file formats, coordinate systems, and class definitions. I built dataset-specific loaders around a common schema, then added checks before anything is exported.',
    result: 'Five export workflows cover COCO segmentation, YOLO detection, YOLO segmentation, GeoJSON, and raster masks. The public framework includes STURM-Flood and xBD/xView2 workflows.',
    visual: 'disasterbench',
  },
  smarthire: {
    question: 'Make the evidence easier to find. Leave the decision to a person.',
    story: 'SmartHire combines section-aware CV parsing, lexical matching, semantic retrieval, and local Ollama models. A reviewer can inspect candidate evidence, ask grounded questions, and prepare interview questions.',
    result: 'Three document formats, an inspectable 100-point heuristic score, and CSV exports that exclude raw CV text. Tests, CI, and Docker support running it beyond a notebook.',
  },
  hybridrag: {
    question: 'Find the complaint that a keyword alone would miss.',
    story: 'This CFPB complaint project separates data inspection, cleaning, keyword search, sentence embeddings, and FAISS indexing. The indexes are saved, so they can be reused rather than rebuilt for every search.',
    result: 'TF-IDF and semantic search paths are implemented. Hybrid fusion and LLM-generated answers remain future work in the repository.',
  },
  construction: {
    question: 'Connect a work description with relevant safety evidence.',
    story: 'An NLP pipeline cleans construction descriptions, creates MPNet embeddings, classifies them with XGBoost, and ranks supporting safety recommendations.',
    result: 'Project evaluation: 83% classification accuracy, MRR 0.92, and MAP 0.89. These measure classification and retrieval—not changes in workplace accident rates.',
  },
  sales: {
    question: 'Turn transaction records into questions a business can answer.',
    story: 'I joined sales, customer, product, and transaction records, then used SQL aggregations and window functions to define revenue, product, and customer KPIs.',
    result: 'The reporting workflow connects SQL analysis with Excel and Power BI views for non-technical users.',
  },
  music: {
    question: 'What does listening data say—and what can’t it tell us?',
    story: 'An exploratory study of music habits and self-reported mental-health scores. I used regression, ANOVA, and visualization to examine listening hours, genre, age, and reported indicators.',
    result: '736 records, with 697 complete observations used for regression. The findings describe associations; they do not establish that music causes an outcome.',
  },
  localization: {
    question: 'Can a Wi-Fi fingerprint tell you where you are indoors?',
    story: 'A UJIIndoorLoc project using 19,937 observations and 520 RSSI features. The workflow handles missing readings, scales features, and compares PCA, SVM, and CNN approaches.',
    result: 'PCA retained 95% of variance. The original project reports 100% building accuracy and 92% floor accuracy for the tuned SVM.',
  },
};
