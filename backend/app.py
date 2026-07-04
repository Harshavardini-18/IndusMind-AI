from flask import Flask
from flask_cors import CORS

# Import Blueprints
from routes.upload import upload_bp
from routes.chatbot import chat_bp
from routes.documents import documents_bp   # <-- ADD THIS
from routes.analysis import analysis_bp
from routes.report import report_bp
from routes.activity import activity_bp
from routes.dashboard import dashboard_bp

# Initialize Flask App
app = Flask(__name__)

# Enable CORS
CORS(app)

# Register Blueprints
app.register_blueprint(upload_bp)
app.register_blueprint(chat_bp)
app.register_blueprint(documents_bp)        # <-- ADD THIS
app.register_blueprint(analysis_bp)
app.register_blueprint(report_bp)
app.register_blueprint(activity_bp)
app.register_blueprint(dashboard_bp)

# Home Route
@app.route("/")
def home():
    return {
        "message": "Welcome to IndusMind AI 🚀",
        "status": "Backend Running Successfully"
    }

if __name__ == "__main__":
    app.run(debug=True)