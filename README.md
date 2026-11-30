# Card Fraud Detection

A small Flask web application that uses a trained Random Forest classifier to classify a transaction from the 30 features in the Credit Card Fraud Detection dataset.

## Project structure

```
backend/
  app.py
  fraud_model.pkl
frontend/
  index.html
  style.css
  script.js
requirements.txt
```

## Requirements

Use Python 3.10 or 3.11 for the smoothest compatibility with the saved scikit-learn model. The model was serialized with scikit-learn 1.6.1.

## Run locally

1. Clone this repository.
2. Create and activate a virtual environment.
3. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Start the app from the repository root:

   ```bash
   python backend/app.py
   ```

5. Open http://127.0.0.1:5000 in your browser.

The API also provides a health check at `/health` and accepts JSON predictions at `/predict`.

## Input format

The prediction endpoint expects all 30 numeric features: `Time`, `V1` through `V28`, and `Amount`.

## Dataset

The original CSV dataset and local virtual environment are intentionally not included in this repository. Do not commit the large dataset or your local `venv` folder.

## Important note

This is an educational project. Predictions are model outputs and are not a guarantee that a transaction is fraudulent or legitimate. Do not use this demo as the sole basis for real financial decisions.
