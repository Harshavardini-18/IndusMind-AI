def analyze_compliance(text):

    text = text.lower()

    checks = [
        "safety",
        "ppe",
        "inspection",
        "permit",
        "training",
        "emergency",
        "hazard",
        "lockout",
        "tagout",
        "fire"
    ]

    results = []

    for item in checks:
        results.append({
            "rule": item.title(),
            "status": "Found" if item in text else "Missing"
        })

    return results