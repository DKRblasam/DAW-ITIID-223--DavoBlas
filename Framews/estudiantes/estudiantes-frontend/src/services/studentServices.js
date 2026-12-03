const BASE_URL = "http://localhost:4321/api/students";

// ── Consultar todos los alumnos ───────────────────────────────────────────────

export const getStudents = async () => {
  const res = await fetch(`${BASE_URL}/checkall`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "No se pudo obtener la lista");
  return data;
};

// ── Consultar un alumno por ID ────────────────────────────────────────────────

export const getStudent = async (id) => {
  const res = await fetch(`${BASE_URL}/checkone/${id}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "No se encontró el alumno");
  return data;
};

// ── Registrar un alumno ───────────────────────────────────────────────────────

export const saveStudent = async (name, carrer) => {
  const form = new FormData();
  form.append("txtName", name);
  form.append("txtCarrer", carrer);

  const res = await fetch(`${BASE_URL}/guardar`, { method: "POST", body: form });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "No se pudo guardar el alumno");
  return data;
};

// ── Actualizar un alumno ──────────────────────────────────────────────────────

export const updateStudent = async (id, name, carrer, state = 1) => {
  const form = new FormData();
  form.append("idStudent", id);
  form.append("txtName", name);
  form.append("txtCarrer", carrer);
  form.append("textState", state);

  const res = await fetch(`${BASE_URL}/updAlumno`, { method: "PUT", body: form });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "No se pudo actualizar el alumno");
  return data;
};

// ── Eliminar un alumno (soft delete) ─────────────────────────────────────────

export const deleteStudent = async (id) => {
  const res = await fetch(`${BASE_URL}/elmAlumno/${id}`, { method: "DELETE" });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "No se pudo eliminar el alumno");
  return data;
};
