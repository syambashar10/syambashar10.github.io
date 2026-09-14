// Every route points to work already described in the supplied résumés or repos.
export const workbench = [
  {
    id: 'data', label: 'A messy dataset', number: '01',
    heading: 'Make the data worth trusting.',
    introduction: 'A model cannot repair a mismatched label or a broken coordinate system. These are the checks I have worked on before training begins.',
    steps: [
      { verb: 'Inspect', text: 'Understand formats, missing values, class definitions, and image–label pairing.', tools: 'Python / Pandas / SQL' },
      { verb: 'Structure', text: 'Build dataset adapters and a common schema without losing source context.', tools: 'GeoPandas / Rasterio / Shapely' },
      { verb: 'Verify', text: 'Check dimensions, coordinate systems, class mappings, and exported annotations.', tools: 'pytest / GeoJSON / OpenCV' },
    ],
    evidence: [{ id: 'disasterbench', label: 'DisasterBench & Annotation Toolkit' }, { id: 'referral', label: 'Clinical referral taxonomy' }],
  },
  {
    id: 'prediction', label: 'A prediction', number: '02',
    heading: 'Build the model. Then question it.',
    introduction: 'My healthcare work includes patient-grouped splits, held-out evaluation, and explanations. A reported score needs the context around it.',
    steps: [
      { verb: 'Establish a baseline', text: 'Define the target, prepare features, and choose a split that respects the data.', tools: 'scikit-learn / Pandas / Statistics' },
      { verb: 'Compare', text: 'Train, tune, and compare models against the same evaluation setup.', tools: 'XGBoost / LightGBM / Optuna' },
      { verb: 'Explain', text: 'Inspect feature contributions and failure cases, then record the experiment.', tools: 'SHAP / MLflow / Model evaluation' },
    ],
    evidence: [{ id: 'waiting-time', label: 'Hospital waiting-time prediction' }, { id: 'icu', label: 'ICU decision-support capstone' }],
  },
  {
    id: 'retrieval', label: 'A search tool', number: '03',
    heading: 'Get from a question to its evidence.',
    introduction: 'Keyword matching and semantic retrieval solve different parts of the problem. My retrieval projects make the supporting text available for inspection.',
    steps: [
      { verb: 'Prepare', text: 'Clean the text and preserve useful document or section boundaries.', tools: 'Python / NLP / Pandas' },
      { verb: 'Retrieve', text: 'Use lexical or embedding-based search and reusable vector indexes.', tools: 'TF-IDF / Sentence Transformers / FAISS' },
      { verb: 'Ground', text: 'In SmartHire and the ICU capstone, connect generated outputs to retrieved evidence.', tools: 'Ollama / RAG / LangGraph / DeepEval' },
    ],
    evidence: [{ id: 'hybridrag', label: 'Complaint search pipeline' }, { id: 'smarthire', label: 'SmartHire AI' }],
  },
  {
    id: 'delivery', label: 'Something people can use', number: '04',
    heading: 'Give the work a usable front door.',
    introduction: 'An API, a small application, or a dashboard: the right output depends on who needs to use it. These are the delivery tools used in my projects.',
    steps: [
      { verb: 'Expose', text: 'Make model inference or analysis available through an application or endpoint.', tools: 'FastAPI / Streamlit' },
      { verb: 'Make repeatable', text: 'Keep configuration explicit, add tests, and package the environment.', tools: 'Docker / pytest / GitHub Actions' },
      { verb: 'Communicate', text: 'Present trends and KPIs in a form that supports an operational decision.', tools: 'Power BI / Excel / SQL' },
    ],
    evidence: [{ id: 'smarthire', label: 'Local-first CV application' }, { id: 'sales', label: 'SQL sales & customer insights' }],
  },
];
