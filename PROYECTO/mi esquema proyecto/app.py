# app.py - GameNova (lista para copiar/pegar)
import os
import secrets
import random
import ssl
import smtplib
import datetime
from email.mime.text import MIMEText

from dotenv import load_dotenv
from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId
from werkzeug.security import generate_password_hash, check_password_hash

# Carga .env
load_dotenv()

app = Flask(__name__)
CORS(app)  # permite llamadas desde frontend

# ---------------- CONFIG ----------------
MONGO_URI = os.environ.get(
    "MONGO_URI",
    "mongodb+srv://rquinte10:52824725@cluster0.1wreext.mongodb.net/?retryWrites=true&w=majority"
)
MAIL_USER = os.environ.get("MAIL_USER", "tucorreo@gmail.com")
MAIL_PASS = os.environ.get("MAIL_PASS", "tu_clave_de_aplicacion")
MAIL_FROM = os.environ.get("MAIL_FROM", MAIL_USER)
CODE_EXPIRY_MINUTES = int(os.environ.get("CODE_EXPIRY_MINUTES", "15"))

# ---------------- CONEXIÓN A MONGO ----------------
client = MongoClient(MONGO_URI)
db = client.get_database("bd1")
usuarios = db.get_collection("usuarios")
sesiones = db.get_collection("sesiones")
verificaciones = db.get_collection("verificaciones")

# ---------------- UTIL: envío de email ----------------
def send_email(recipient_email: str, subject: str, body: str):
    if not MAIL_USER or not MAIL_PASS:
        raise RuntimeError("MAIL_USER / MAIL_PASS no configurados")
    msg = MIMEText(body)
    msg["Subject"] = subject
    msg["From"] = MAIL_FROM
    msg["To"] = recipient_email
    context = ssl.create_default_context()
    with smtplib.SMTP("smtp.gmail.com", 587) as server:
        server.starttls(context=context)
        server.login(MAIL_USER, MAIL_PASS)
        server.sendmail(MAIL_FROM, [recipient_email], msg.as_string())

# ---------------- UTIL: sesiones ----------------
def create_session(user_id):
    token = secrets.token_urlsafe(32)
    sesiones.insert_one({
        "token": token,
        "user_id": ObjectId(user_id),
        "created_at": datetime.datetime.utcnow()
    })
    return token

def delete_session(token):
    sesiones.delete_one({"token": token})

def get_user_by_token(token):
    s = sesiones.find_one({"token": token})
    if not s: return None
    return usuarios.find_one({"_id": ObjectId(s["user_id"])})

def generate_6_digit_code():
    return f"{random.randint(0, 999999):06d}"

# ---------------- RUTAS ----------------
@app.route("/api/register", methods=["POST"])
def register():
    data = request.json or {}
    username = (data.get("username") or "").strip()
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if not username or not email or not password:
        return jsonify({"error": "Faltan campos"}), 400
    if usuarios.find_one({"username": username}):
        return jsonify({"error": "Usuario ya existe"}), 400
    if usuarios.find_one({"email": email}):
        return jsonify({"error": "Email ya registrado"}), 400

    pw_hash = generate_password_hash(password)
    user = {
        "username": username,
        "email": email,
        "password_hash": pw_hash,
        "verified": False,
        "created_at": datetime.datetime.utcnow()
    }
    res = usuarios.insert_one(user)
    user_id = res.inserted_id

    # Código de verificación
    code = generate_6_digit_code()
    expires_at = datetime.datetime.utcnow() + datetime.timedelta(minutes=CODE_EXPIRY_MINUTES)
    verificaciones.insert_one({
        "user_id": user_id,
        "code": code,
        "expires_at": expires_at,
        "created_at": datetime.datetime.utcnow()
    })

    # Enviar correo
    try:
        subject = "Código de verificación GameNova"
        body = f"Hola {username}, tu código es: {code}. Expira en {CODE_EXPIRY_MINUTES} minutos."
        send_email(email, subject, body)
    except Exception as e:
        return jsonify({"success": True, "message": "usuario_creado_but_email_failed", "detail": str(e)}), 200

    return jsonify({"success": True, "message": "verification_sent", "user": {"username": username, "email": email}}), 201

@app.route("/api/verify", methods=["POST"])
def verify_code():
    data = request.json or {}
    username = (data.get("username") or "").strip()
    code = (data.get("code") or "").strip()
    if not username or not code:
        return jsonify({"error": "Faltan campos"}), 400

    user = usuarios.find_one({"username": username})
    if not user: return jsonify({"error": "Usuario no encontrado"}), 404
    if user.get("verified"): return jsonify({"success": True, "message": "already_verified"}), 200

    v = verificaciones.find_one({"user_id": user["_id"], "code": code})
    if not v: return jsonify({"error": "Código inválido"}), 400
    if v["expires_at"] < datetime.datetime.utcnow():
        verificaciones.delete_one({"_id": v["_id"]})
        return jsonify({"error": "Código expirado"}), 400

    usuarios.update_one({"_id": user["_id"]}, {"$set": {"verified": True}})
    verificaciones.delete_many({"user_id": user["_id"]})
    token = create_session(user["_id"])
    return jsonify({"success": True, "session_token": token, "user": {"username": user["username"], "email": user["email"]}}), 200

@app.route("/api/login", methods=["POST"])
def login():
    data = request.json or {}
    username = (data.get("username") or "").strip()
    password = data.get("password") or ""
    if not username or not password: return jsonify({"error": "Faltan campos"}), 400

    user = usuarios.find_one({"username": username})
    if not user or not check_password_hash(user["password_hash"], password):
        return jsonify({"error": "Credenciales inválidas"}), 401
    if not user.get("verified"): return jsonify({"error": "Usuario no verificado"}), 403

    token = create_session(user["_id"])
    return jsonify({"success": True, "user": {"username": user["username"], "email": user["email"]}, "session_token": token}), 200

@app.route("/api/logout", methods=["POST"])
def logout():
    auth = request.headers.get("Authorization")
    if auth and auth.startswith("Bearer "):
        token = auth.split(" ")[1]
        delete_session(token)
    return jsonify({"success": True})

# ---------------- RUN ----------------
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)