activities = []


def add_activity(activity):
    global activities

    activities.insert(0, activity)

    # Keep only last 10 activities
    activities = activities[:10]


def get_activities():
    return activities