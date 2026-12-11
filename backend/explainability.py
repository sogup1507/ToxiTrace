# explainability.py
# Toxic word and phrase importance analysis

import pandas as pd
import re

from model import predict_toxicity, get_toxic_probability
from severity import get_severity


def calculate_word_importance(text):
    """
    Estimate the importance of each word by removing it
    and measuring how much the toxicity probability changes.
    """

    words = text.split()

    original_probability = get_toxic_probability(text)

    results = []

    for i, word in enumerate(words):

        modified_words = words[:i] + words[i + 1:]
        modified_text = " ".join(modified_words)

        modified_probability = get_toxic_probability(modified_text)

        importance = original_probability - modified_probability

        results.append({
            "word": word,
            "original_probability": original_probability,
            "modified_probability": modified_probability,
            "importance": importance
        })

    importance_df = pd.DataFrame(results)

    importance_df["importance_percent"] = (
        importance_df["importance"] * 100
    )

    return importance_df

def calculate_phrase_importance(text, ngram_sizes=(2, 3)):
    """
    Estimate the importance of word phrases by removing each
    phrase and measuring the change in toxicity probability.
    """

    words = text.split()

    original_probability = get_toxic_probability(text)

    results = []

    for n in ngram_sizes:

        if len(words) < n:
            continue

        for i in range(len(words) - n + 1):

            phrase_words = words[i:i + n]
            phrase = " ".join(phrase_words)

            remaining_words = words[:i] + words[i + n:]
            modified_text = " ".join(remaining_words)

            modified_probability = get_toxic_probability(modified_text)

            importance = (
                original_probability - modified_probability
            )

            results.append({
                "phrase": phrase,
                "ngram_size": n,
                "original_probability": original_probability,
                "modified_probability": modified_probability,
                "importance": importance,
                "importance_percent": importance * 100
            })

    return pd.DataFrame(results)

def clean_important_terms(importance_df, top_n=5, min_importance=0.01):
    """
    Clean, filter, and rank important words.
    """

    cleaned_df = importance_df.copy()

    cleaned_df["clean_word"] = cleaned_df["word"].apply(
        lambda x: re.sub(
            r"^[^\w\u0900-\u097F]+|[^\w\u0900-\u097F]+$",
            "",
            x
        )
    )

    cleaned_df = cleaned_df[
        cleaned_df["clean_word"].str.len() > 0
    ]

    cleaned_df = cleaned_df[
        cleaned_df["importance"] >= min_importance
    ]

    cleaned_df = cleaned_df.sort_values(
        "importance",
        ascending=False
    ).reset_index(drop=True)

    return cleaned_df.head(top_n)

def get_explanation_terms(
    text,
    top_n=5,
    min_importance=0.01
):
    """
    Generate reliable word-level explanations.

    Caution predictions (20%–80% toxicity probability)
    do not receive individual word explanations because
    word-occlusion importance is not sufficiently reliable
    in this range.

    For decisive predictions, only words contributing at
    least 1 percentage point to toxicity probability are kept.
    """

    prediction = predict_toxicity(text)

    toxicity_probability = prediction["toxic_probability"]

    empty_columns = [
        "term",
        "type",
        "importance",
        "importance_percent"
    ]

    # Do not provide word-level explanations for Caution
    if 0.20 <= toxicity_probability < 0.80:
        return pd.DataFrame(columns=empty_columns)

    word_df = calculate_word_importance(text)

    if word_df.empty:
        return pd.DataFrame(columns=empty_columns)

    # Keep only meaningful positive contributions
    word_df = word_df[
        word_df["importance"] >= min_importance
    ].copy()

    if word_df.empty:
        return pd.DataFrame(columns=empty_columns)

    # Clean punctuation from the beginning/end of words
    word_df["clean_word"] = word_df["word"].apply(
        lambda x: re.sub(
            r"^[^\w\u0900-\u097F]+|[^\w\u0900-\u097F]+$",
            "",
            x
        )
    )

    # Remove entries that become empty after cleaning
    word_df = word_df[
        word_df["clean_word"].str.len() > 0
    ]

    word_df = word_df.sort_values(
        "importance",
        ascending=False
    ).head(top_n)

    explanations = []

    for _, row in word_df.iterrows():
        explanations.append({
            "term": row["clean_word"],
            "type": "word",
            "importance": row["importance"],
            "importance_percent": row["importance_percent"]
        })

    if not explanations:
        return pd.DataFrame(columns=empty_columns)

    return pd.DataFrame(explanations).reset_index(drop=True)

def remove_overlapping_explanations(explanation_df):
    """
    Remove explanations that overlap with a more important
    explanation term.
    """

    if explanation_df.empty:
        return explanation_df

    df = explanation_df.copy()

    df = df.sort_values(
        "importance",
        ascending=False
    ).reset_index(drop=True)

    selected = []
    selected_terms = []

    for _, row in df.iterrows():

        term = row["term"]

        overlaps = False

        for selected_term in selected_terms:

            if (
                term.lower() in selected_term.lower()
                or selected_term.lower() in term.lower()
            ):
                overlaps = True
                break

        if not overlaps:

            selected.append(row.to_dict())
            selected_terms.append(term)

    return pd.DataFrame(selected).reset_index(drop=True)

def highlight_explanation_terms(text, explanation_df):
    """
    Highlight important words or phrases in the original text.
    """

    if explanation_df.empty:
        return text

    highlighted_text = text

    terms = (
        explanation_df["term"]
        .dropna()
        .astype(str)
        .tolist()
    )

    # Match longer terms first
    terms = sorted(
        set(terms),
        key=len,
        reverse=True
    )

    for term in terms:

        if not term.strip():
            continue

        # Allow punctuation immediately after the term.
        # This lets "idiot" match "idiot!" or "idiot," etc.
        pattern = (
            r"(?<!\w)"
            + re.escape(term)
            + r"(?=\W|$)"
        )

        highlighted_text = re.sub(
            pattern,
            lambda match: f"**{match.group(0)}**",
            highlighted_text,
            count=1,
            flags=re.UNICODE | re.IGNORECASE
        )

    return highlighted_text

def analyze_comment(text, top_n=5):
    """
    Run the complete toxicity analysis pipeline for one comment.
    """

    if not isinstance(text, str) or not text.strip():
        return {
            "text": text,
            "predicted_class": "Invalid Input",
            "severity": "N/A",
            "toxic_probability": None,
            "toxic_probability_percent": None,
            "important_terms": pd.DataFrame(),
            "highlighted_text": ""
        }

    text = text.strip()

    prediction = predict_toxicity(text)

    toxic_probability = prediction["toxic_probability"]

    predicted_class = (
        "Toxic"
        if prediction["label"] == 1
        else "Non-Toxic"
    )

    severity = get_severity(toxic_probability)

    explanation_df = get_explanation_terms(
        text,
        top_n=top_n
    )

    explanation_df = remove_overlapping_explanations(
        explanation_df
    )

    highlighted_text = highlight_explanation_terms(
        text,
        explanation_df
    )

    return {
        "text": text,
        "predicted_class": predicted_class,
        "severity": severity,
        "toxic_probability": toxic_probability,
        "toxic_probability_percent": toxic_probability * 100,
        "important_terms": explanation_df,
        "highlighted_text": highlighted_text
    }