# ToxiTrace Backend

The ToxiTrace backend serves a fine-tuned XLM-RoBERTa model through a FastAPI API. It classifies comments as toxic or non-toxic, assigns a severity category, and highlights words that influence the model's toxicity score.

## Technology Stack

- **FastAPI** — API endpoints and request handling
- **PyTorch** — model inference
- **Hugging Face Transformers** — tokenizer and XLM-RoBERTa model loading
- **Pandas** — filtering and ranking explanation terms

## Folder Structure

```text
backend/
├── api_server.py       # FastAPI endpoints and CORS configuration
├── model.py            # Model loading and toxicity prediction
├── explainability.py   # Word importance and highlighting
├── severity.py         # Toxicity severity thresholds
└── README.md
```

## Model Setup

The backend expects the fine-tuned model and tokenizer in:

```text
models/xlm_roberta_toxic_detector/
```

This path is resolved from the project root. The fine-tuned checkpoint is not included in the repository. A model preparation script or notebook is planned to populate this directory.

The backend automatically selects CUDA when available and otherwise uses the CPU. Input is tokenized with a maximum sequence length of 128 tokens.

## Run Locally

From the project root, activate the Conda environment and start the API:

```cmd
conda activate toxic-detector
cd backend
uvicorn api_server:app --reload
```

The API runs at `http://127.0.0.1:8000`.

Interactive API documentation is available at `http://127.0.0.1:8000/docs`.

The configured frontend origin is `http://localhost:5173`.

## API Endpoints

### GET /health

Checks whether the API is running.

```json
{
  "status": "ok",
  "message": "Toxic Comment Detector API is running"
}
```

### POST /analyze

Analyzes a comment and returns its classification, severity, toxicity score, explanation terms, and highlighted text.

Example request:

```json
{
  "text": "Enter a comment to analyze",
  "top_n": 5
}
```

- `text` (string, required): Comment to analyze.
- `top_n` (integer, optional): Maximum number of explanation terms before overlap filtering. Defaults to 5.

The response contains:

- `text`
- `classification`
- `severity`
- `toxicity_score` — percentage from 0 to 100
- `explanations` — ranked explanation terms
- `highlighted_text` — original text with selected terms marked in bold Markdown

## Classification and Severity

The model predicts one of two classes: **Toxic** or **Non-Toxic**.

Severity is a separate mapping of the toxic-class probability:

| Toxicity score | Severity |
|---|---|
| Below 20% | Neutral |
| 20% to below 80% | Caution |
| 80% and above | Toxic |

These severity categories are not additional trained model classes.

## Explainability

ToxiTrace estimates word importance by removing one word at a time and measuring the change in the model's toxic-class probability.

```text
Importance = Original probability - Probability without the word
```

The backend filters out words with an importance below 0.01 (one percentage point), cleans punctuation, ranks the remaining terms, and removes overlapping explanations.

For predictions in the Caution range, the backend returns no word-level explanations.

Phrase-importance functions for two- and three-word sequences are also present, but are not currently used by the API analysis pipeline.

## Limitations

- Word importance measures model sensitivity, not a word's inherent toxicity or the author's intent.
- Sarcasm, slang, and code-mixed language can affect predictions.
- Text beyond the 128-token limit is truncated.
- Word-level explanations require additional model inference, so longer comments may take more time to analyze.