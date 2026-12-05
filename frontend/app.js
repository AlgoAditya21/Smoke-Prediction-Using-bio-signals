const API_URL = window.SMOKE_APP_CONFIG?.predictUrl || "";

const fieldGroups = [
  {
    title: "Patient profile",
    description: "Age and body measurements.",
    fields: [
      {
        key: "age",
        label: "Age",
        unit: "years",
        hint: "Adult age in completed years.",
        min: 18,
        max: 100,
        step: 1,
        placeholder: "55",
      },
      {
        key: "height(cm)",
        label: "Height",
        unit: "cm",
        hint: "Standing height measured in centimeters.",
        min: 120,
        max: 230,
        step: 0.1,
        placeholder: "165",
      },
      {
        key: "weight(kg)",
        label: "Weight",
        unit: "kg",
        hint: "Body weight measured in kilograms.",
        min: 30,
        max: 250,
        step: 0.1,
        placeholder: "68",
      },
      {
        key: "waist(cm)",
        label: "Waist",
        unit: "cm",
        hint: "Waist circumference in centimeters.",
        min: 40,
        max: 180,
        step: 0.1,
        placeholder: "84",
      },
    ],
  },
  {
    title: "Sensory checks",
    description: "Vision and hearing metrics from the screening exam.",
    fields: [
      {
        key: "eyesight(left)",
        label: "Eyesight left",
        unit: "score",
        hint: "Left-eye acuity value from the dataset.",
        min: 0,
        max: 9.9,
        step: 0.1,
        placeholder: "1.0",
      },
      {
        key: "eyesight(right)",
        label: "Eyesight right",
        unit: "score",
        hint: "Right-eye acuity value from the dataset.",
        min: 0,
        max: 9.9,
        step: 0.1,
        placeholder: "1.0",
      },
      {
        key: "hearing(left)",
        label: "Hearing left",
        unit: "grade",
        hint: "Left-ear hearing grade used by the full model.",
        min: 1,
        max: 4,
        step: 1,
        placeholder: "1",
        models: ["full"],
      },
      {
        key: "hearing(right)",
        label: "Hearing right",
        unit: "grade",
        hint: "Right-ear hearing grade used by the full model.",
        min: 1,
        max: 4,
        step: 1,
        placeholder: "1",
        models: ["full"],
      },
    ],
  },
  {
    title: "Vital signs",
    description: "Blood pressure and glucose-related signals.",
    fields: [
      {
        key: "systolic",
        label: "Systolic pressure",
        unit: "mmHg",
        hint: "Upper blood pressure reading.",
        min: 70,
        max: 240,
        step: 1,
        placeholder: "128",
      },
      {
        key: "relaxation",
        label: "Diastolic pressure",
        unit: "mmHg",
        hint: "Lower blood pressure reading.",
        min: 40,
        max: 160,
        step: 1,
        placeholder: "82",
      },
      {
        key: "fasting blood sugar",
        label: "Fasting blood sugar",
        unit: "mg/dL",
        hint: "Fasting glucose concentration.",
        min: 40,
        max: 400,
        step: 1,
        placeholder: "96",
      },
    ],
  },
  {
    title: "Blood chemistry",
    description: "Lipid, protein, and liver-related measurements.",
    fields: [
      {
        key: "Cholesterol",
        label: "Cholesterol",
        unit: "mg/dL",
        hint: "Total serum cholesterol.",
        min: 50,
        max: 400,
        step: 1,
        placeholder: "180",
      },
      {
        key: "triglyceride",
        label: "Triglycerides",
        unit: "mg/dL",
        hint: "Serum triglyceride level.",
        min: 1,
        max: 1000,
        step: 1,
        placeholder: "150",
      },
      {
        key: "HDL",
        label: "HDL",
        unit: "mg/dL",
        hint: "High-density lipoprotein.",
        min: 1,
        max: 150,
        step: 1,
        placeholder: "45",
      },
      {
        key: "LDL",
        label: "LDL",
        unit: "mg/dL",
        hint: "Low-density lipoprotein.",
        min: 1,
        max: 1860,
        step: 1,
        placeholder: "110",
      },
      {
        key: "hemoglobin",
        label: "Hemoglobin",
        unit: "g/dL",
        hint: "Blood hemoglobin concentration.",
        min: 4,
        max: 22,
        step: 0.1,
        placeholder: "14.5",
      },
      {
        key: "Urine protein",
        label: "Urine protein",
        unit: "grade",
        hint: "Urine protein grade used by the full model.",
        min: 1,
        max: 6,
        step: 1,
        placeholder: "1",
        models: ["full"],
      },
      {
        key: "serum creatinine",
        label: "Serum creatinine",
        unit: "mg/dL",
        hint: "Kidney function marker.",
        min: 0.1,
        max: 15,
        step: 0.1,
        placeholder: "0.9",
      },
      {
        key: "AST",
        label: "AST",
        unit: "U/L",
        hint: "Aspartate transaminase.",
        min: 5,
        max: 800,
        step: 1,
        placeholder: "24",
      },
      {
        key: "ALT",
        label: "ALT",
        unit: "U/L",
        hint: "Alanine transaminase.",
        min: 1,
        max: 3000,
        step: 1,
        placeholder: "28",
      },
      {
        key: "Gtp",
        label: "GGT",
        unit: "U/L",
        hint: "Gamma-glutamyl transferase.",
        min: 1,
        max: 1000,
        step: 1,
        placeholder: "31",
      },
    ],
  },
  {
    title: "Oral health",
    description: "Use 0 for absent and 1 for present.",
    fields: [
      {
        key: "dental caries",
        label: "Dental caries",
        unit: "flag",
        hint: "0 for no caries, 1 for caries present.",
        min: 0,
        max: 1,
        step: 1,
        placeholder: "0",
        models: ["full"],
      },
    ],
  },
];

const samplePatients = {
  full: {
    "age": 55,
    "height(cm)": 165,
    "weight(kg)": 68,
    "waist(cm)": 84,
    "eyesight(left)": 0.9,
    "eyesight(right)": 1.0,
    "hearing(left)": 1,
    "hearing(right)": 1,
    "systolic": 132,
    "relaxation": 86,
    "fasting blood sugar": 96,
    "Cholesterol": 182,
    "triglyceride": 168,
    "HDL": 43,
    "LDL": 108,
    "hemoglobin": 14.6,
    "Urine protein": 1,
    "serum creatinine": 0.9,
    "AST": 24,
    "ALT": 28,
    "Gtp": 33,
    "dental caries": 0,
  },
  compact: {
    "age": 50,
    "height(cm)": 170,
    "weight(kg)": 72,
    "waist(cm)": 86,
    "eyesight(left)": 1.0,
    "eyesight(right)": 1.1,
    "systolic": 128,
    "relaxation": 82,
    "fasting blood sugar": 92,
    "Cholesterol": 176,
    "triglyceride": 154,
    "HDL": 47,
    "LDL": 104,
    "hemoglobin": 15.1,
    "serum creatinine": 0.8,
    "AST": 22,
    "ALT": 25,
    "Gtp": 29,
  },
};

const form = document.getElementById("prediction-form");
const groupsContainer = document.getElementById("field-groups");
const progress = document.getElementById("form-progress");
const submitButton = document.getElementById("submit-btn");
const resultCard = document.getElementById("result-card");
const outputState = document.getElementById("output-state");
const scoreRing = document.getElementById("score-ring");
const scoreValue = document.getElementById("score-value");
const resultDetails = document.getElementById("result-details");
const resultLabel = document.getElementById("result-label");
const resultModel = document.getElementById("result-model");
const resultMessage = document.getElementById("result-message");
const errorBanner = document.getElementById("error-banner");

let pendingRequest;
const modelNames = { full: "Full model", compact: "Compact model" };

function selectedModel() {
  return form.querySelector('input[name="model"]:checked').value;
}

function activeInputs() {
  return [...groupsContainer.querySelectorAll("input:not(:disabled)")];
}

function updateProgress() {
  const inputs = activeInputs();
  const filled = inputs.filter((input) => input.value !== "").length;
  progress.textContent = `${filled} of ${inputs.length} inputs filled`;
}

function renderFieldGroups() {
  for (const group of fieldGroups) {
    const section = document.createElement("section");
    section.className = "field-group";
    section.innerHTML = `
      <header><h4>${group.title}</h4><p>${group.description}</p></header>
      <div class="field-grid"></div>
    `;
    const grid = section.querySelector(".field-grid");

    for (const field of group.fields) {
      const id = `measurement-${groupsContainer.children.length}-${grid.children.length}`;
      const wrapper = document.createElement("div");
      wrapper.className = "field";
      if (field.models) {
        wrapper.dataset.models = field.models.join(" ");
      }
      wrapper.innerHTML = `
        <label for="${id}"><span>${field.label}</span><small>${field.unit}</small></label>
        <input id="${id}" name="${field.key}" type="number"
          inputmode="${field.step === 1 ? "numeric" : "decimal"}"
          min="${field.min}" max="${field.max}" step="${field.step}" placeholder="${field.placeholder}"
          aria-describedby="${id}-hint" required>
        <span class="sr-only" id="${id}-hint">${field.hint}</span>
      `;
      grid.append(wrapper);
    }

    groupsContainer.append(section);
  }
}

function setBusy(isBusy) {
  submitButton.disabled = isBusy;
  submitButton.textContent = isBusy ? "Running prediction…" : "Run prediction";
  resultCard.setAttribute("aria-busy", String(isBusy));
}

function resetOutput() {
  pendingRequest?.abort();
  pendingRequest = undefined;
  setBusy(false);
  errorBanner.hidden = true;
  if (outputState.dataset.tone === "idle") {
    return;
  }
  outputState.textContent = "Ready";
  outputState.dataset.tone = "idle";
  scoreRing.style.setProperty("--score", "0%");
  scoreValue.textContent = "—";
  resultDetails.hidden = true;
  resultMessage.textContent = "Run a profile to see its estimated smoking probability.";
}

function updateModel() {
  const model = selectedModel();
  for (const field of groupsContainer.querySelectorAll("[data-models]")) {
    const shown = field.dataset.models.split(" ").includes(model);
    field.hidden = !shown;
    field.querySelector("input").disabled = !shown;
  }

  for (const group of groupsContainer.children) {
    group.hidden = !group.querySelector("input:not(:disabled)");
  }

  resetOutput();
  updateProgress();
}

function fillSamplePatient() {
  const sample = samplePatients[selectedModel()];
  for (const input of activeInputs()) {
    input.value = sample[input.name];
  }
  resetOutput();
  updateProgress();
}

function normalizeProbability(value) {
  if (Array.isArray(value)) {
    value = value.at(-1);
  }
  if (typeof value === "string" && value.trim() !== "") {
    value = Number(value);
  }
  if (typeof value === "boolean") {
    value = Number(value);
  }
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 100) {
    return null;
  }
  return value > 1 ? value / 100 : value;
}

function pickProbability(data) {
  const candidates = [
    data?.smoking_probability, data?.probability, data?.score,
    data?.prob, data?.prediction, data?.smoking,
  ];

  for (const candidate of candidates) {
    const probability = normalizeProbability(candidate);
    if (probability !== null) {
      return probability;
    }
  }
  return null;
}

function renderResult(data, model) {
  const probability = pickProbability(data);
  const explicitLabel = data?.label ?? data?.smoking_label ?? data?.prediction_label;
  if (probability === null && explicitLabel == null) {
    throw new Error("The prediction service returned neither a probability nor a class label.");
  }

  const label = explicitLabel ?? (probability >= 0.5 ? "Smoking" : "Non-smoking");
  const percent = probability === null ? null : (probability * 100).toFixed(1);
  const route = data.model ?? model;
  outputState.textContent = "Complete";
  outputState.dataset.tone = "complete";
  scoreRing.style.setProperty("--score", percent === null ? "0%" : `${percent}%`);
  scoreValue.textContent = percent === null ? "—" : `${percent}%`;
  resultLabel.textContent = label === 1 || label === "1" ? "Smoking"
    : label === 0 || label === "0" ? "Non-smoking"
    : label;
  resultModel.textContent = Object.hasOwn(modelNames, route) ? modelNames[route] : route;
  resultDetails.hidden = false;
  resultMessage.textContent = data.message ?? (probability === null
    ? "The service returned a class label only."
    : "Estimated probability for the smoking class.");
}

function predictInBrowser(model, features) {
  const { intercept, terms } = browserModels[model];
  let logit = intercept;
  for (const { key, mean, scale, weight } of terms) {
    logit += ((features[key] - mean) / scale) * weight;
  }
  return { model, smoking_probability: 1 / (1 + Math.exp(-logit)) };
}

async function predictWithService(payload, signal) {
  let response;
  try {
    response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, inputs: payload.features }),
      signal,
    });
  } catch {
    throw new Error("Could not reach the prediction service. Check your connection and try again.");
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const detail = data?.detail ?? data?.message;
    throw new Error(typeof detail === "string" ? detail : `Prediction service returned HTTP ${response.status}.`);
  }
  return data;
}

async function submitPrediction(event) {
  event.preventDefault();
  if (pendingRequest || !form.reportValidity()) {
    return;
  }

  const model = selectedModel();
  const features = Object.fromEntries(activeInputs().map((input) => [input.name, input.valueAsNumber]));
  resetOutput();
  const request = new AbortController();
  pendingRequest = request;
  setBusy(true);

  try {
    const data = API_URL
      ? await predictWithService({ model, features }, request.signal)
      : predictInBrowser(model, features);
    if (request.signal.aborted) {
      return;
    }
    renderResult(data, model);
    if (window.matchMedia("(max-width: 760px)").matches) {
      resultCard.scrollIntoView({ block: "start" });
    }
  } catch (error) {
    if (!request.signal.aborted) {
      errorBanner.textContent = error.message;
      errorBanner.hidden = false;
    }
  } finally {
    if (pendingRequest === request) {
      pendingRequest = undefined;
      setBusy(false);
    }
  }
}

renderFieldGroups();
updateModel();

if (API_URL) {
  document.getElementById("engine-mode").textContent = "API inference";
  document.getElementById("privacy-note").textContent = "Measurements are sent to the configured prediction service.";
}

form.querySelectorAll('input[name="model"]').forEach((input) => {
  input.addEventListener("change", updateModel);
});
groupsContainer.addEventListener("input", () => {
  resetOutput();
  updateProgress();
});
document.querySelectorAll("[data-fill-sample]").forEach((control) => {
  control.addEventListener("click", fillSamplePatient);
});
form.addEventListener("submit", submitPrediction);
