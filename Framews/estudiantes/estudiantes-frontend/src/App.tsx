import { useCallback, useEffect, useState } from "react";

import Estudiante from "./components/common/Estudiante";
import { ToastContainer } from "./components/common/Toast";
import { useToast } from "./hooks/useToast";
import {
  deleteStudent,
  getStudents,
  saveStudent,
  updateStudent,
} from "./services/studentServices";

interface Student {
  id: number;
  name: string;
  carrer: string;
}

export default function App() {
  const [estudiantes, setEstudiantes] = useState<Student[]>([]);
  const [name, setName] = useState("");
  const [carrer, setCarrer] = useState("");
  const [loading, setLoading] = useState(false);

  const { toasts, addToast, removeToast } = useToast();

  // ── Cargar lista ───────────────────────────────────────────────────────────

  const fetchStudents = useCallback(async () => {
    try {
      const data = await getStudents();
      setEstudiantes(data.alumnos);
    } catch {
      addToast("No se pudo cargar la lista de estudiantes", "error");
    }
  }, [addToast]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // ── Registrar ──────────────────────────────────────────────────────────────

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !carrer.trim()) {
      addToast("Por favor, completa todos los campos", "error");
      return;
    }

    setLoading(true);
    try {
      await saveStudent(name.trim(), carrer.trim());
      setName("");
      setCarrer("");
      await fetchStudents();
      addToast("Estudiante registrado correctamente", "success");
    } catch (error) {
      addToast(error instanceof Error ? error.message : "Error al guardar", "error");
    } finally {
      setLoading(false);
    }
  };

  // ── Actualizar ─────────────────────────────────────────────────────────────

  const handleUpdate = async (updated: Student) => {
    try {
      await updateStudent(updated.id, updated.name, updated.carrer);
      setEstudiantes((prev) =>
        prev.map((s) => (s.id === updated.id ? updated : s))
      );
      addToast("Estudiante actualizado correctamente", "success");
    } catch (error) {
      addToast(error instanceof Error ? error.message : "Error al actualizar", "error");
    }
  };

  // ── Eliminar ───────────────────────────────────────────────────────────────

  const handleDelete = async (id: number) => {
    try {
      await deleteStudent(id);
      setEstudiantes((prev) => prev.filter((s) => s.id !== id));
      addToast("Estudiante eliminado", "success");
    } catch (error) {
      addToast(error instanceof Error ? error.message : "Error al eliminar", "error");
    }
  };

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <>
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <main className="container">
        <header className="app-header">
          <h1>Lista de Estudiantes</h1>
          <p className="app-subtitle">Gestión de alumnos registrados</p>
        </header>

        {/* Formulario de registro */}
        <section className="card form-card">
          <h2>Registrar estudiante</h2>
          <form onSubmit={handleSubmit} className="form">
            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Nombre</label>
                <input
                  id="name"
                  type="text"
                  placeholder="Ej. David García"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={loading}
                />
              </div>
              <div className="field">
                <label htmlFor="carrer">Carrera</label>
                <input
                  id="carrer"
                  type="text"
                  placeholder="Ej. ITIID"
                  value={carrer}
                  onChange={(e) => setCarrer(e.target.value)}
                  disabled={loading}
                />
              </div>
              <button type="submit" className="btn btn--primary" disabled={loading}>
                {loading ? "Guardando…" : "Agregar"}
              </button>
            </div>
          </form>
        </section>

        {/* Lista */}
        <section className="card list-card">
          <div className="list-header">
            <h2>Estudiantes registrados</h2>
            <span className="badge">{estudiantes.length}</span>
          </div>

          {estudiantes.length === 0 ? (
            <p className="empty-state">No hay estudiantes registrados aún.</p>
          ) : (
            <ul className="student-list">
              {estudiantes.map((student) => (
                <Estudiante
                  key={student.id}
                  student={student}
                  onDelete={handleDelete}
                  onUpdate={handleUpdate}
                />
              ))}
            </ul>
          )}
        </section>
      </main>
    </>
  );
}
