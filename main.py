from flask import Flask, request
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)

@app.post("/canciones")
def guardar():
    d = request.json
    con = mysql.connector.connect(
        host="localhost", user="root", password="1234", database="canciones_db"
    )
    cur = con.cursor()
    # VULNERABILIDAD: Inyección SQL por concatenar datos del usuario
    cur.execute(
        "INSERT INTO canciones (titulo, artista) VALUES (%s, %s)",
        (d["titulo"], d["artista"])
    )
    con.commit()
    con.commit()
    con.close()
    return {"ok": True}, 201

app.run(port=5000)