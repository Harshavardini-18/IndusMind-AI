import re

def analyze_maintenance(text):

    recommendations = []

    lower = text.lower()

    if "inspection" in lower:
        recommendations.append({
            "priority": "Medium",
            "issue": "Inspection Required",
            "recommendation": "Schedule equipment inspection."
        })

    if "failure" in lower:
        recommendations.append({
            "priority": "High",
            "issue": "Equipment Failure",
            "recommendation": "Immediate maintenance required."
        })

    if "temperature" in lower:
        recommendations.append({
            "priority": "High",
            "issue": "High Temperature",
            "recommendation": "Check cooling system."
        })

    if "vibration" in lower:
        recommendations.append({
            "priority": "Medium",
            "issue": "Abnormal Vibration",
            "recommendation": "Inspect bearings."
        })

    return recommendations