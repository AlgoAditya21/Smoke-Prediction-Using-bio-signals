# Predict-Smoking-Using-Bio-Signals
Goal is to use binary classification to predict a patient's smoking status and also its quitting probability given information about various other health indicators.

## PulseScope frontend

Open [frontend/index.html](frontend/index.html) in a browser, or serve the frontend from the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory frontend
```

Visit `http://127.0.0.1:8000`. Choose a model route, click **Load sample**, then **Run prediction**. The output estimates smoking status. The Full route takes 22 measurements. The Compact route takes 18 and uses the same feature set as [LightGBM.py](LightGBM.py).

The default frontend runs two standardized logistic-regression models trained on `train.csv`. Measurements stay in the browser. To regenerate the small model bundle after changing the training data, run `python export_frontend_models.py` in an environment with `pandas` and `scikit-learn` installed.

### Optional prediction service

For API inference, set `window.SMOKE_APP_CONFIG = { predictUrl: "/predict" };` in a script before `app.js` loads. Use a same-origin endpoint or configure CORS on a separate backend. The frontend posts `model` (`full` or `compact`) and all fields for that route in `features`. It also provides `inputs` as an alias for existing integrations. The service can return a response such as:

```json
{
  "model": "full",
  "smoking_probability": 0.83,
  "label": "Smoking"
}
```
