from flask import Blueprint, jsonify
import os

documents_bp = Blueprint("documents", __name__)

UPLOAD_FOLDER = "uploads"


@documents_bp.route("/documents", methods=["GET"])
def get_documents():

    documents = []

    if not os.path.exists(UPLOAD_FOLDER):
        return jsonify(documents)

    for filename in os.listdir(UPLOAD_FOLDER):

        filepath = os.path.join(UPLOAD_FOLDER, filename)

        if os.path.isfile(filepath):

            size = round(os.path.getsize(filepath) / 1024, 2)

            documents.append({
                "filename": filename,
                "size": f"{size} KB",
                "status": "Analyzed"
            })

    return jsonify(documents)