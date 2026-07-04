import re


def extract_entities(text):

    equipment = list(set(re.findall(r'(Pump\s?[A-Za-z0-9-]+|Valve\s?[A-Za-z0-9-]+|Motor\s?[A-Za-z0-9-]+|Boiler\s?[A-Za-z0-9-]+)', text)))

    dates = list(set(re.findall(r'\d{2}[/-]\d{2}[/-]\d{4}', text)))

    maintenance = []

    keywords = [
        "inspection",
        "maintenance",
        "repair",
        "replacement",
        "lubrication",
        "calibration",
        "shutdown"
    ]

    lower = text.lower()

    for word in keywords:
        if word in lower:
            maintenance.append(word.title())

    return {
        "equipment": equipment,
        "maintenance": maintenance,
        "dates": dates
    }