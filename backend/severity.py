# severity.py
# Toxicity severity classification


def get_severity(toxic_probability):
    """
    Convert toxicity probability into a severity category.

    Current working thresholds:
    < 20%  -> Neutral
    < 80%  -> Caution
    >= 80% -> Toxic
    """

    if toxic_probability < 0.20:
        return "Neutral"

    elif toxic_probability < 0.80:
        return "Caution"

    else:
        return "Toxic"