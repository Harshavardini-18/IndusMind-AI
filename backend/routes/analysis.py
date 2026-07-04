from flask import Blueprint, jsonify

from services.analysis_store import get_analysis

analysis_bp = Blueprint("analysis", __name__)


@analysis_bp.route("/analysis", methods=["GET"])
def analysis():

    return jsonify(get_analysis())