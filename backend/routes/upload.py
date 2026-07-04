from flask import Blueprint, request, jsonify
import os
from datetime import datetime

from services.pdf_reader import extract_text
from services.document_store import save_document
from services.chroma_db import add_document
from services.knowledge_graph import extract_entities
from services.maintenance_ai import analyze_maintenance
from services.compliance_ai import analyze_compliance

from services.analysis_store import save_analysis
from services.activity_store import add_activity
from services.dashboard_store import update_dashboard

upload_bp = Blueprint("upload", __name__)

UPLOAD_FOLDER = "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@upload_bp.route("/upload", methods=["POST"])
def upload_file():

    # Check if file exists
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]

    # Check filename
    if file.filename == "":
        return jsonify({"error": "No file selected"}), 400

    # Save uploaded file
    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    # Extract text
    text = extract_text(filepath)

    # Save document
    save_document(text)

    # Store in ChromaDB
    add_document(text, file.filename)

    # Generate AI Results
    entities = extract_entities(text)
    maintenance = analyze_maintenance(text)
    compliance = analyze_compliance(text)

    # Simple Summary
    summary = text[:1000]

    # Save analysis
    analysis = {
        "filename": file.filename,
        "characters": len(text),
        "summary": summary,
        "knowledge_graph": entities,
        "maintenance": maintenance,
        "compliance": compliance
    }

    save_analysis(analysis)

    # -----------------------------
    # Update Dashboard Statistics
    # -----------------------------

    update_dashboard(
        maintenance,
        compliance
    )

    # -----------------------------
    # Save Recent Activity
    # -----------------------------

    current_time = datetime.now().strftime("%I:%M %p")

    add_activity({
        "icon": "📄",
        "title": f"Uploaded {file.filename}",
        "time": current_time
    })

    add_activity({
        "icon": "🧠",
        "title": "Knowledge Graph Generated",
        "time": current_time
    })

    add_activity({
        "icon": "🛠",
        "title": "Maintenance Analysis Completed",
        "time": current_time
    })

    add_activity({
        "icon": "📋",
        "title": "Compliance Report Generated",
        "time": current_time
    })

    return jsonify({
        "message": "Document processed successfully",
        "filename": file.filename,
        "characters": len(text),
        "summary": summary,
        "knowledge_graph": entities,
        "maintenance": maintenance,
        "compliance": compliance
    })