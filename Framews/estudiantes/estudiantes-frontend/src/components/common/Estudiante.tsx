import { useState } from "react";

interface Student {
  id: number;
  name: string;
  carrer: string;
}

interface EstudianteProps {
  student: Student;
  onDelete: (id: number) => void;
  onUpdate: (student: Student) => void;
}

export default function Estudiante({ student, onDelete, onUpdate }: EstudianteProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(student.name);
  const [carrer, setCarrer] = useState(student.carrer);

  const handleSave = () => {
    if (!name.trim() || !carrer.trim()) return;
    onUpdate({ ...student, name: name.trim(), carrer: carrer.trim() });
    setEditing(false);
  };

  const handleCancel = () => {
    setName(student.name);
    setCarrer(student.carrer);
    setEditing(false);
  };

  if (editing) {
    return (
      <li className="student-item student-item--editing">
        <div className="student-edit-fields">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nombre"
            autoFocus
          />
          <input
            type="text"
            value={carrer}
            onChange={(e) => setCarrer(e.target.value)}
            placeholder="Carrera"
          />
        </div>
        <div className="student-actions">
          <button type="button" className="btn btn--save" onClick={handleSave}>
            Guardar
          </button>
          <button type="button" className="btn btn--cancel" onClick={handleCancel}>
            Cancelar
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className="student-item">
      <div className="student-info">
        <span className="student-name">{student.name}</span>
        <span className="student-carrer">{student.carrer}</span>
      </div>
      <div className="student-actions">
        <button
          type="button"
          className="btn btn--edit"
          onClick={() => setEditing(true)}
        >
          Editar
        </button>
        <button
          type="button"
          className="btn btn--delete"
          onClick={() => onDelete(student.id)}
        >
          Eliminar
        </button>
      </div>
    </li>
  );
}
