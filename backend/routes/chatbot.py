from flask import Blueprint, request, jsonify

from services.ai_service import ask_ai
from services.chroma_db import search_document

chat_bp = Blueprint("chat", __name__)


@chat_bp.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()

    question = data.get("question")

    if not question:
        return jsonify({
            "error": "Question is required."
        }), 400

    # Search the vector database for relevant document chunks
    documents = search_document(question)

    if not documents:
        return jsonify({
            "answer": "No relevant information found. Please upload an industrial document first."
        })

    # Combine retrieved chunks into context
    context = "\n\n".join(documents)

    # Ask AI using the retrieved context
    answer = ask_ai(question, context)

    return jsonify({
        "question": question,
        "answer": answer
    })