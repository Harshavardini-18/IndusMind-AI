dashboard_data = {
    "documents": 0,
    "queries": 0,
    "maintenance_alerts": 0,
    "compliance_score": 100
}


def update_dashboard(maintenance, compliance):
    dashboard_data["documents"] += 1

    # Every upload generates 4 AI tasks
    dashboard_data["queries"] += 4

    dashboard_data["maintenance_alerts"] = len(maintenance)

    if len(compliance) == 0:
        dashboard_data["compliance_score"] = 100
    else:
        found = 0

        for item in compliance:
            if item.get("status") == "Found":
                found += 1

        dashboard_data["compliance_score"] = int(
            (found / len(compliance)) * 100
        )


def get_dashboard():
    return dashboard_data