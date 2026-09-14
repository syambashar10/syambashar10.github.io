// Updated from the two résumés supplied in September 2026.
// Logos are only used for matching organizations. A text monogram is a fallback,
// not an invented company logo.
export const experience = [
  {
    id: 'sehtana', category: 'Research & engineering',
    organization: 'Sehtana', role: 'AI Research & Machine Learning Engineer',
    dates: 'Apr 2026 — Present', location: 'Doha, Qatar', initials: 'S',
    summary: 'From evaluating healthcare AI ideas to implementing a hospital waiting-time prediction prototype.',
    details: [
      'Assessed product value, data requirements, feasibility, and clinical-operational constraints before prioritizing waiting-time prediction.',
      'Built dataset adapters, schema validation, cleaning, configurable features and targets, patient-grouped splits, training, tuning, and evaluation.',
      'Evaluated LightGBM on 56,644 frozen test encounters and added reproducible model selection and SHAP analysis.',
      'Prepared inference and retraining workflows with MLflow, FastAPI, Docker, automated tests, and configuration-driven data contracts.',
    ],
  },
  {
    id: 'udst-research', category: 'Research & engineering',
    organization: 'University of Doha for Science and Technology', role: 'AI & NLP Research Assistant',
    dates: 'Apr 2025 — Present', location: 'Doha, Qatar', logo: 'assets/logos/udst.png',
    summary: 'Clinical referral classification research using 331 de-identified encounters, classical ML, and six LLM prompting strategies.',
    details: [
      'Expanded the routing taxonomy from 4 specialties covering 47.1% of cases to 17 canonical specialties covering 90.9%.',
      'Turned an 8-column source into a 24-feature analytical dataset, extracted six vital signs, and resolved inconsistent labels in 36 records.',
      'Compared Logistic Regression and XGBoost, including SMOTE experiments, using stratified five-fold cross-validation and an 80/20 holdout.',
      'Added macro/weighted F1, confusion matrices, parsing-error analysis, structured-output validation, and a FastAPI endpoint.',
    ],
  },
  {
    id: 'qcri-disaster', category: 'Research & engineering',
    organization: 'Qatar Computing Research Institute', role: 'Research Intern · Disaster Remote Sensing & AI',
    dates: 'May 2026 — Jul 2026', location: 'Doha, Qatar', logo: 'assets/logos/qcri.png',
    summary: 'Built inspection and label-standardization workflows for a 44-dataset catalog covering floods, wildfires, landslides, and building damage.',
    details: [
      'Standardized six or more imagery and annotation formats through dataset-specific loaders and a shared internal schema.',
      'Delivered five export workflows: COCO segmentation, YOLO detection, YOLO segmentation, GeoJSON, and raster masks.',
      'Checked image/label pairing, dimensions, coordinate reference systems, class mappings, metadata consistency, and conversion quality.',
    ],
  },
  {
    id: 'qcri-watermarking', category: 'Research & engineering',
    organization: 'Qatar Computing Research Institute', role: 'Research Intern · LLM Text Watermarking',
    dates: 'May 2025 — Oct 2025', location: 'Doha, Qatar', logo: 'assets/logos/qcri.png',
    summary: 'Evaluated SAFESEAL and related watermarking methods under paraphrasing, prompt variation, sampling changes, and text edits.',
    details: [
      'Automated watermark generation, detection, attack evaluation, and result analysis with Python and GPU workflows.',
      'Reviewed failure cases and documented findings in technical reports and research presentations.',
    ],
  },
  {
    id: 'udst-operations', category: 'Operations, teaching & events',
    organization: 'University of Doha for Science and Technology', role: 'Facilities Operations & Customer Service Assistant',
    dates: 'Dec 2023 — Aug 2026', location: 'Doha, Qatar', logo: 'assets/logos/udst.png',
    summary: 'Supported campus facility users and 30+ events, while building Excel and Power BI reporting for bookings, revenue, and utilization.',
    details: [
      'Handled customer inquiries, reservations, payment questions, equipment requests, facility access, and complaint resolution.',
      'Contributed to approximately 16% revenue growth from 2023 to 2026 through service promotion, follow-ups, and repeat-booking support.',
      'Used booking, cancellation, and facility-use trends to inform promotions, scheduling, and customer retention.',
      'Coordinated venue readiness, organizer requirements, equipment availability, and post-event checks.',
    ],
  },
  {
    id: 'wec', category: 'Operations, teaching & events',
    organization: 'FIA World Endurance Championship', role: 'Track / Pit Marshal',
    dates: 'Feb 2025 — Mar 2025', location: 'Doha, Qatar', initials: 'WEC',
    summary: 'Relayed track and pit incidents between race control, officials, safety personnel, and emergency teams during live racing.',
    details: [],
  },
  {
    id: 'teaching', category: 'Operations, teaching & events',
    organization: 'University of Doha for Science and Technology', role: 'Student Teaching Assistant · Statistics',
    dates: 'Aug 2023 — Jan 2024', location: 'Doha, Qatar', logo: 'assets/logos/udst.png',
    summary: 'Tutored probability, hypothesis testing, regression, and statistical inference, with feedback on assignments and quantitative reasoning.',
    details: [],
  },
  {
    id: 'fifa', category: 'Operations, teaching & events',
    organization: 'FIFA World Cup Qatar 2022', role: 'Team Leader · Spectator Services',
    dates: 'Nov 2022 — Jan 2023', location: 'Corniche D, Doha', logo: 'assets/logos/fifa-world-cup-2022.png',
    summary: 'Led a 15-member spectator-services team during high-volume event operations.',
    details: [
      'Assigned coverage areas, delivered briefings, monitored service delivery, and escalated operational issues.',
      'Supported navigation, queues, accessibility, and crowd flow in coordination with security, transport, hospitality, and venue teams.',
    ],
  },
  {
    id: 'world-traveller', category: 'Operations, teaching & events',
    organization: 'World Traveller Ltd', role: 'Customer Relationship & Sales Executive',
    dates: 'Jan 2022 — Sep 2022', location: 'Dhaka, Bangladesh', initials: 'WT',
    summary: 'Managed travel-service inquiries, quotations, booking support, payments, and after-sales follow-up.',
    details: [
      'Re-engaged past customers and followed up with new leads by phone, email, and WhatsApp.',
      'Handled booking changes and special requests while maintaining customer, payment, and sales records in Excel.',
    ],
  },
];
