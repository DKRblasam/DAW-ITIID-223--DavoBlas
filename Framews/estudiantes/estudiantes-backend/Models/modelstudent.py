from config import mysql_


def select_all():
    """Retorna todos los alumnos activos."""
    cursor = mysql_.connection.cursor()
    try:
        cursor.execute("SELECT * FROM tb_alumnos WHERE state = 1;")
        return cursor.fetchall()
    finally:
        cursor.close()


def select_one(student_id: int):
    """Retorna un alumno activo por ID."""
    cursor = mysql_.connection.cursor()
    try:
        cursor.execute(
            "SELECT * FROM tb_alumnos WHERE state = 1 AND id = %s;",
            (student_id,),
        )
        return cursor.fetchone()
    finally:
        cursor.close()


def ins_student(name: str, carrer: str) -> int:
    """Inserta un alumno y retorna su nuevo ID."""
    if not name.strip() or not carrer.strip():
        raise ValueError("Nombre y carrera no pueden estar vacíos")

    cursor = mysql_.connection.cursor()
    try:
        cursor.execute(
            "INSERT INTO tb_alumnos (nombre, carrera) VALUES (%s, %s);",
            (name.strip(), carrer.strip()),
        )
        mysql_.connection.commit()
        return cursor.lastrowid
    except Exception:
        mysql_.connection.rollback()
        raise
    finally:
        cursor.close()


def upd_student(student_id: int, name: str, carrer: str, state: int) -> int:
    """Actualiza un alumno; retorna filas afectadas."""
    if not name.strip() or not carrer.strip():
        raise ValueError("Nombre y carrera no pueden estar vacíos")

    cursor = mysql_.connection.cursor()
    try:
        cursor.execute(
            """
            UPDATE tb_alumnos
            SET nombre = %s, carrera = %s, state = %s
            WHERE id = %s;
            """,
            (name.strip(), carrer.strip(), state, student_id),
        )
        mysql_.connection.commit()
        return cursor.rowcount
    except Exception:
        mysql_.connection.rollback()
        raise
    finally:
        cursor.close()


def elm_student(student_id: int) -> int:
    """Soft-delete de un alumno; retorna filas afectadas."""
    cursor = mysql_.connection.cursor()
    try:
        cursor.execute(
            "UPDATE tb_alumnos SET state = 0 WHERE id = %s AND state = 1;",
            (student_id,),
        )
        mysql_.connection.commit()
        return cursor.rowcount
    except Exception:
        mysql_.connection.rollback()
        raise
    finally:
        cursor.close()
