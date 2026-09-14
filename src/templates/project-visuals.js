// Code-native diagrams of actual workflows. No simulated charts or patient data.
export function projectVisual(id) {
  if (id === 'icu') return `<figure class="project-diagram clinical-diagram" aria-label="ICU prototype workflow: patient features, XGBoost risk estimate, SHAP explanations, retrieved evidence, and guardrail checks">
    <figcaption><span>01 / System sketch</span><span>Research prototype</span></figcaption>
    <div class="diagram-input">Patient features <span>from MIMIC-IV</span></div>
    <span class="diagram-arrow" aria-hidden="true">↓</span>
    <div class="model-node"><span>XGBoost</span><strong>Risk estimate</strong><small>Six-hour prediction horizon</small></div>
    <div class="diagram-branches"><span>SHAP<br /><b>Why this score?</b></span><span>RAG<br /><b>What evidence?</b></span></div>
    <div class="diagram-check">Guardrail checks <span>→</span> Decision support</div>
    <p class="diagram-note">A score, its explanation, and the evidence behind it.</p>
  </figure>`;
  if (id === 'waiting-time') return `<figure class="project-diagram waiting-diagram" aria-label="Waiting-time prototype stages: data contract, patient-grouped split, LightGBM evaluation on 56,644 frozen test encounters, tracked runs and API inference">
    <figcaption><span>02 / Evaluation notes</span><span>Sehtana</span></figcaption>
    <ol class="pipeline-notes"><li><span>01</span><div><strong>Data contract</strong><small>Adapters · schema · validation</small></div></li><li><span>02</span><div><strong>Patient-grouped split</strong><small>Keep the evaluation reproducible</small></div></li><li><span>03</span><div><strong>LightGBM evaluation</strong><small>56,644 frozen test encounters</small></div></li><li><span>04</span><div><strong>Tracked runs → API</strong><small>MLflow · SHAP · FastAPI</small></div></li></ol>
    <p class="diagram-note">The evaluation path matters as much as the model.</p>
  </figure>`;
  if (id === 'disasterbench') return `<figure class="project-diagram dataset-diagram" aria-label="Dataset loaders standardize imagery and annotations through a common schema, validate them, then export COCO, YOLO, GeoJSON, or raster masks">
    <figcaption><span>04 / Format translation</span><span>DisasterBench</span></figcaption>
    <div class="dataset-sources"><span>Flood imagery</span><span>Building damage</span><span>Other datasets</span></div>
    <span class="diagram-arrow" aria-hidden="true">↓</span><div class="schema-node">Dataset-specific loaders<br /><strong>One shared schema</strong></div>
    <p class="schema-check">Pairing / dimensions / CRS / classes</p>
    <div class="dataset-exports">COCO · YOLO · GeoJSON · Masks</div>
    <p class="diagram-note">Normalize the structure. Keep the source context.</p>
  </figure>`;
  return '';
}
