# Card Fraud Detection

A Flask web application that uses a trained Random Forest classifier to classify a transaction using the 30 features in the Credit Card Fraud Detection dataset.

## Project structure

```
backend/
  app.py
  fraud_model.pkl   # add your trained model here (not committed)
frontend/
  index.html
  style.css
  script.js
requirements.txt
```

## Requirements

Use Python 3.10 or 3.11. The supplied model was serialized with scikit-learn 1.6.1, so install that version to avoid version-mismatch issues.

## Run locally

1. Clone this repository.
2. Create and activate a virtual environment.
3. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Copy your trained `fraud_model.pkl` file into the `backend/` folder. The model is not included in this public repository.
5. Start the app from the repository root:

   ```bash
   python backend/app.py
   ```

6. Open http://127.0.0.1:5000 in your browser.

The API provides a health check at `/health` and accepts JSON predictions at `/predict`. It expects all 30 numeric features: `Time`, `V1` through `V28`, and `Amount`.

## Dataset and model

The original CSV dataset, trained model binary, and local virtual environment are intentionally excluded from this repository. Do not commit the large dataset or your local `venv`. The application will show a clear error if the model file has not been placed in `backend/`.

## Important note

This is an educational project. Predictions are model outputs and are not a guarantee that a transaction is fraudulent or legitimate. Do not use this demo as the sole basis for real financial decisions.
