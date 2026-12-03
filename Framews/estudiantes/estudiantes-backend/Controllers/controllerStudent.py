from flask import Blueprint, jsonify, request

from Models.modelstudent import (
    select_all,
    select_one,
    ins_student,
    upd_student,
    elm_student,
)

cStudentBP = Blueprint("controlador_alumno", __name__)


# ── Utilidad ──────────────────────────────────────────────────────────────────

def _ok(data: dict, status: int = 200):
    return jsonify({"ok": True, **data}), status


def _err(message: str, status: int = 500):
    return jsonify({"ok": False, "error": message}), status


# ── Raíz ─────────────────────────────────────────────────────────────────────

@cStudentBP.route("/")
def inicio():
    return "<h1>Backend de alumnos 🎓</h1>"


# ── GET /checkall ─────────────────────────────────────────────────────────────

@cStudentBP.route("/checkall", methods=["GET"])
def checkall():
    try:
        rows = select_all()
        estudiantes = [
            {"id": r[0], "name": r[1], "carrer": r[2], "state": r[3]}
            for r in rows
        ]
        return _ok({"alumnos": estudiantes})
    except Exception as e:
        return _err(str(e))


# ── GET /checkone/<id> ────────────────────────────────────────────────────────

@cStudentBP.route("/checkone/<int:student_id>", methods=["GET"])
def checkone(student_id: int):
    try:
        alumno = select_one(student_id)
        if alumno is None:
            return _err("No se encontró el alumno", 404)
        return _ok({"estudiante": alumno})
    except Exception as e:
        return _err(str(e))


# ── POST /guardar ─────────────────────────────────────────────────────────────

@cStudentBP.route("/guardar", methods=["POST"])
def guardar():
    try:
        name = request.form.get("txtName", "").strip()
        carrer = request.form.get("txtCarrer", "").strip()

        if not name or not carrer:
            return _err("Nombre y carrera son obligatorios", 400)

        new_id = ins_student(name, carrer)
        return _ok({"mensaje": "Estudiante guardado correctamente", "id": new_id}, 201)
    except ValueError as e:
        return _err(str(e), 400)
    except Exception as e:
        return _err(str(e))


# ── PUT /updAlumno ────────────────────────────────────────────────────────────

@cStudentBP.route("/updAlumno", methods=["PUT"])
def actualizar():
    try:
        student_id_raw = request.form.get("idStudent", "").strip()
        name = request.form.get("txtName", "").strip()
        carrer = request.form.get("txtCarrer", "").strip()
        state_raw = request.form.get("textState", "1").strip()

        if not student_id_raw or not name or not carrer:
            return _err("ID, nombre y carrera son obligatorios", 400)

        student_id = int(student_id_raw)
        state = int(state_raw)

        if state not in (0, 1):
            return _err("El estado debe ser 0 o 1", 400)

        affected = upd_student(student_id, name, carrer, state)
        return _ok({"mensaje": "Alumno actualizado correctamente", "filas": affected})
    except ValueError as e:
        return _err(str(e) or "El ID y el estado deben ser numéricos", 400)
    except Exception as e:
        return _err(str(e))


# ── DELETE /elmAlumno/<id> ────────────────────────────────────────────────────

@cStudentBP.route("/elmAlumno/<int:student_id>", methods=["DELETE"])
def eliminar(student_id: int):
    try:
        affected = elm_student(student_id)
        if affected == 0:
            return _err("No se encontró ningún alumno activo con ese ID", 404)
        return _ok({"mensaje": "Alumno eliminado exitosamente"})
    except Exception as e:
        return _err(str(e))
