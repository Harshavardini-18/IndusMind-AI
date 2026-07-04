analysis_data = {}


def save_analysis(data):
    global analysis_data
    analysis_data = data


def get_analysis():
    return analysis_data