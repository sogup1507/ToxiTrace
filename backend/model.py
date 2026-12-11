# model.py
# Model loading and toxicity prediction

import torch
import torch.nn.functional as F
from transformers import AutoTokenizer, AutoModelForSequenceClassification
from pathlib import Path


# Path to the trained XLM-RoBERTa model
MODEL_PATH = Path(__file__).resolve().parent.parent / "models" / "xlm_roberta_toxic_detector"


# Select GPU if available, otherwise use CPU
device = torch.device(
    "cuda" if torch.cuda.is_available() else "cpu"
)


# Load tokenizer
tokenizer = AutoTokenizer.from_pretrained(MODEL_PATH)


# Load trained classification model
model = AutoModelForSequenceClassification.from_pretrained(
    MODEL_PATH
)


# Move model to the selected device
model.to(device)


# Put model in evaluation mode
model.eval()


print(f"Model loaded successfully.")
print(f"Device: {device}")

def predict_toxicity(text):
    """
    Predict whether a comment is toxic and return
    the probability of each class.
    """

    # Tokenize the input text
    inputs = tokenizer(
        text,
        return_tensors="pt",
        truncation=True,
        padding=True,
        max_length=128
    )

    # Move tokenized inputs to the same device as the model
    inputs = {
        key: value.to(device)
        for key, value in inputs.items()
    }

    # Disable gradient calculation during inference
    with torch.no_grad():
        outputs = model(**inputs)

    # Convert logits into probabilities
    probabilities = F.softmax(
        outputs.logits,
        dim=-1
    )[0]

    # Select the class with the highest probability
    predicted_label = torch.argmax(probabilities).item()

    return {
        "label": predicted_label,
        "non_toxic_probability": probabilities[0].item(),
        "toxic_probability": probabilities[1].item()
    }

def get_toxic_probability(text):
    """
    Return only the toxicity probability for a given text.
    """

    result = predict_toxicity(text)

    return result["toxic_probability"]