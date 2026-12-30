<table>
  <tr>
    <td width="130" align="center" valign="middle">
      <img src="frontend/src/assets/toxitrace-mark.png"
           alt="ToxiTrace Logo"
           width="100">
    </td>
    <td valign="middle">
      <h1>ToxiTrace</h1>
      <h3>Multilingual Toxic Comment Classification</h3>
      <p>
        An AI-powered application for detecting toxic comments
        in English, Hindi, and Hinglish using a fine-tuned
        XLM-RoBERTa model.
      </p>
    </td>
  </tr>
</table>


---

## Application Preview

### Home – Dark Theme

![ToxiTrace Home – Dark Theme](screenshots/01-home-dark.png)

### Application Demo

![ToxiTrace Application Demo](screenshots/toxitrace-demo.gif)

### Analysis History – Dark Theme

![ToxiTrace History – Dark Theme](screenshots/04-history-dark.png)

### Home – Light Theme

![ToxiTrace Home – Light Theme](screenshots/05-home-light.png)

For all application screenshots, including analyzer and results pages in both themes, visit the [Screenshots Gallery](screenshots/README.md).

---

## About the Project

**ToxiTrace** is a multilingual toxic comment classification application developed to identify potentially harmful or toxic text.

The project uses a fine-tuned **XLM-RoBERTa Base** transformer model to classify comments into two categories:

- **Non-Toxic**
- **Toxic**

Along with classification, ToxiTrace provides a toxicity probability score, severity indication, and word-level or phrase-level explanations using an occlusion-based approach.

The application combines a React frontend with a FastAPI backend and a PyTorch-based machine learning model.

This is an individual project developed as part of my AI/ML learning and project development journey.

## Key Features

- **Multilingual Classification:** Supports toxic comment analysis for English, Hindi, and Hinglish text.
- **Transformer-Based Model:** Uses a fine-tuned XLM-RoBERTa Base model for binary toxicity classification.
- **Toxicity Score:** Displays the predicted toxicity probability as a percentage.
- **Severity Indication:** Categorizes results into Neutral, Caution, and Toxic levels using predefined UI thresholds.
- **Explainable Predictions:** Uses word and phrase occlusion to identify text segments that influence the model's prediction.
- **Interactive Dashboard:** Provides a React-based interface with dark and light themes.
- **Analysis History:** Includes an interface for viewing previous analysis results.
- **REST API:** Uses FastAPI to connect the frontend with the machine learning backend.

> **Note:** The YouTube Analyzer interface is under development and is not presented as a completed feature.

## How ToxiTrace Works

The application follows this general workflow:

```mermaid
flowchart TD
    A["Comment Input"] --> B["Text Preprocessing and Tokenization"]
    B --> C["XLM-RoBERTa Toxicity Prediction"]
    C --> D["Occlusion-Based Explainability"]
    D --> E["Severity Calculation"]
    E --> F["Result Returned Through FastAPI"]
    F --> G["React Dashboard Displays Results"]
```

1. The user enters a comment through the frontend.
2. The backend receives the text through the FastAPI endpoint.
3. The tokenizer converts the text into model-compatible inputs.
4. The fine-tuned XLM-RoBERTa model predicts the probabilities of both classes.
5. Occlusion-based analysis evaluates how selected words or phrases influence the prediction.
6. The backend calculates the severity category.
7. The result is returned to the frontend and displayed to the user.

## Model Architecture

ToxiTrace uses **FacebookAI/xlm-roberta-base** as its pretrained transformer model.

The pretrained model is fine-tuned for binary toxic comment classification.

```mermaid
flowchart TD
    A["Input Comment"] --> B["XLM-RoBERTa Tokenizer"]
    B --> C["Input IDs and Attention Mask"]
    C --> D["Pretrained XLM-RoBERTa Base"]
    D --> E["Fine-Tuned Classification Head"]
    E --> F["Softmax Probabilities"]
    F --> G["Binary Classification"]
    F --> H["Toxicity Score"]
    G --> I["Non-Toxic / Toxic"]
    H --> J["Severity Assignment"]
    J --> K["Neutral"]
    J --> L["Caution"]
    J --> M["Toxic"]
```

### Training Configuration

| Parameter | Configuration |
|---|---|
| Pretrained Model | FacebookAI/xlm-roberta-base |
| Architecture | XLM-RoBERTa Base |
| Task | Binary Classification |
| Maximum Sequence Length | 128 |
| Training Epochs | 3 |
| Batch Size | 8 |
| Learning Rate | 2e-5 |
| Weight Decay | 0.01 |
| Mixed Precision | FP16 |
| Framework | PyTorch |
| Training Library | Hugging Face Transformers |

The model was fine-tuned using the prepared toxic comment dataset. It was not trained from scratch.

## Model Performance

Two approaches were evaluated: a traditional machine learning baseline and the fine-tuned transformer model.

| Metric | TF-IDF + Logistic Regression | XLM-RoBERTa |
|---|---:|---:|
| Accuracy | 91.89% | **94.22%** |
| Precision | 94.07% | **95.04%** |
| Recall | 89.21% | **93.16%** |
| F1-Score | 91.58% | **94.09%** |

The fine-tuned XLM-RoBERTa model achieved better performance across all four reported evaluation metrics.

## Explainability – Word and Phrase Occlusion

ToxiTrace uses an **occlusion-based explainability approach** to help users understand which parts of a comment influence the model's prediction.

The approach works by:

1. Calculating the toxicity probability of the original comment.
2. Masking or removing a selected word or phrase.
3. Running the modified comment through the model again.
4. Comparing the new toxicity probability with the original probability.
5. Using the probability change to estimate the influence of that text segment.

A decrease in toxicity probability after removing a segment suggests that the segment contributed to the original prediction.

The application uses these changes to highlight influential words or phrases in the analyzed comment.

**Important:** These highlights represent model sensitivity, not proof that a particular word is inherently toxic or that the author intended harm. The explanations are approximate and depend on the model's behavior.

## Severity Classification

ToxiTrace converts the predicted toxicity probability into three user-interface severity categories.

| Toxicity Score | Severity |
|---|---|
| Below 20% | Neutral |
| 20% to below 80% | Caution |
| 80% and above | Toxic |

These are application-level display thresholds. The underlying machine learning model performs binary classification, not three-class classification.

## Technology Stack

### Machine Learning and Backend

- Python
- PyTorch
- Hugging Face Transformers
- XLM-RoBERTa
- FastAPI
- Uvicorn
- Pydantic
- Pandas

### Frontend

- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

### Development Tools

- Jupyter Notebook
- VS Code
- Git and GitHub

## Project Structure

```text
ToxiTrace/
│
├── backend/
│   ├── api_server.py
│   ├── model.py
│   ├── explainability.py
│   └── severity.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── config/
│   │   └── services/
│   ├── package.json
│   └── README.md
│
├── data/
│   └── Dataset files (not included in GitHub)
│
├── models/
│   ├── baseline_tfidf_logistic_regression.joblib
│   └── xlm_roberta_toxic_detector/
│       └── Generated model files (not included in GitHub)
│
├── notebooks/
│   ├── 01_data_preprocessing.ipynb
│   ├── 02_transformer_model.ipynb
│   └── 03_severity_and_explainability.ipynb
│
├── screenshots/
│   ├── 01-home-dark.png
│   ├── 02-analyzer-dark.png
│   ├── 03-results-dark.png
│   ├── 04-history-dark.png
│   ├── 05-home-light.png
│   ├── 06-analyzer-light.png
│   ├── 07-results-light.png
│   ├── 08-history-light.png
│   ├── toxitrace-demo.gif
│   └── README.md
│
└── .gitignore
```

The structure above represents the main project directories and files. Dataset files and the fine-tuned transformer checkpoint are maintained separately from the public repository.

## Dataset Information

The prepared dataset contains **8,877 comments** after cleaning.

| Dataset Split | Number of Comments |
|---|---:|
| Training | 6,213 |
| Validation | 1,332 |
| Testing | 1,332 |
| **Total** | **8,877** |

### Class Distribution

| Class | Comments | Percentage |
|---|---:|---:|
| Non-Toxic | 4,491 | 50.59% |
| Toxic | 4,386 | 49.41% |
| **Total** | **8,877** | **100%** |

The dataset files are not included in this public repository. Refer to the data documentation for information about the expected dataset format and preparation process.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sogup1507/ToxiTrace.git
cd ToxiTrace
```

### 2. Set Up the Backend

Create and activate a Python virtual environment:

```bash
python -m venv venv
```

On Windows:

```bash
venv\Scripts\activate
```

Install the backend dependencies:

```bash
pip install fastapi uvicorn pydantic pandas torch transformers
```

### 3. Obtain the Fine-Tuned Model

**Important: Cloning this repository does not download the fine-tuned XLM-RoBERTa model.**

The trained model checkpoint is excluded from GitHub because of its large file size.

A model-generation script or Jupyter Notebook will be provided separately. Running it will generate the fine-tuned model and automatically save the required files in:

```text
models/xlm_roberta_toxic_detector/
```

The generated directory must contain the model and tokenizer files required by the backend.

Until the model has been generated and saved in this location, the backend cannot load the trained classifier.

### 4. Start the Backend

From the project root, activate the Python environment and run:

```bash
cd backend
uvicorn api_server:app --reload
```

The backend will be available at:

```text
http://127.0.0.1:8000
```

You can check its health using:

```text
http://127.0.0.1:8000/health
```

### 5. Set Up the Frontend

Open a second terminal and navigate to the frontend directory:

```bash
cd ToxiTrace/frontend
```

Install the frontend dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

The frontend sends comment analysis requests to the relative endpoint `POST /analyze`. During local development, Vite proxies these requests to the FastAPI backend running at `http://127.0.0.1:8000`, as configured in `frontend/vite.config.js`.

**Note:** The backend must be running and the trained model must be available before comment analysis can work.

## API Reference

The FastAPI backend exposes the following endpoints.

### 1. Health Check

**Endpoint:**

```http
GET /health
```

Checks whether the backend API is running.

### 2. Analyze Comment

**Endpoint:**

```http
POST /analyze
```

**Request Body:**

```json
{
  "text": "Your comment goes here",
  "top_n": 5
}
```

| Parameter | Type | Description |
|---|---|---|
| `text` | String | Comment to analyze |
| `top_n` | Integer | Number of influential terms to consider; defaults to 5 |

**Response Fields:**

| Field | Description |
|---|---|
| `text` | Original comment |
| `classification` | Predicted class |
| `severity` | Severity category |
| `toxicity_score` | Predicted toxicity probability as a percentage |
| `explanations` | Influential-term information returned by the explainability module |
| `highlighted_text` | Comment with influential segments highlighted |

Interactive API documentation is available through FastAPI at:

```text
http://127.0.0.1:8000/docs
```

## Limitations

- Model predictions may be affected by sarcasm, slang, spelling variations, and context-dependent expressions.
- Hinglish and other code-mixed language patterns may not always be classified accurately.
- Language and dialect diversity in the dataset may limit generalization.
- False positives and false negatives are possible.
- Occlusion-based explanations are approximate and should not be treated as definitive interpretations of language.
- The YouTube Analyzer interface is still under development.

## Future Improvements

- Expand the training dataset with more diverse multilingual comments.
- Improve classification of Hinglish and code-mixed text.
- Evaluate model performance separately across supported languages.
- Improve explainability and contextual understanding.
- Complete and integrate the YouTube Analyzer.
- Explore further model optimization and performance improvements.

## Project Documentation

Additional documentation is available in the following directories:

- [Backend Documentation](backend/README.md)
- [Frontend Documentation](frontend/README.md)
- [Dataset Documentation](data/README.md)
- [Model Documentation](models/README.md)
- [Application Screenshots](screenshots/README.md)

---

<p align="center">
  <strong>ToxiTrace – Multilingual Toxic Comment Classification</strong>
  <br>
  Developed as an individual AI/ML project.
</p>
