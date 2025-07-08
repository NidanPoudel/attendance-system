"""Application configuration loaded from environment variables."""

import os
from dotenv import load_dotenv

load_dotenv()

# Database (SQLite)
DB_PATH = os.getenv("DB_PATH", "../api/data/attendance.db")

# Service
HOST = os.getenv("HOST", "0.0.0.0")
PORT = int(os.getenv("PORT", "5001"))

# Models
INSIGHTFACE_MODEL_NAME = os.getenv("INSIGHTFACE_MODEL_NAME", "buffalo_l")

# Face detection quality threshold
MIN_FACE_DET_SCORE = float(os.getenv("MIN_FACE_DET_SCORE", "0.5"))

# Anti-spoofing
# Temporarily hard-disabled to prevent false negatives in production recognition.
ANTISPOOF_ENABLED = False
ANTISPOOF_MODEL_PATH = os.getenv("ANTISPOOF_MODEL_PATH", "")
ANTISPOOF_THRESHOLD = float(os.getenv("ANTISPOOF_THRESHOLD", "0.5"))
ANTISPOOF_REAL_CLASS_INDEX = int(os.getenv("ANTISPOOF_REAL_CLASS_INDEX", "0"))
