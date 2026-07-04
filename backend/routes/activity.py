
from flask import Blueprint, jsonify
from services.activity_store import get_activities

activity_bp = Blueprint("activity", __name__)


@activity_bp.route("/activity")
def activity():

    return jsonify(get_activities())