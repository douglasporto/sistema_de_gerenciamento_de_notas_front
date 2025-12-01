import { useAlert } from "../hooks/ProviderAlert";
import { api } from "../services/api";
import { useState, useEffect } from "react";
import { Pencil } from "lucide-react";

export function StudentsTable({ handleEditStudent }) {
  const [students, setStudents] = useState([]);
  const { setAlert } = useAlert();

  useEffect(() => {
    const getStudents = async () => {
      try {
        const response = await api.get("/alunos");
        setStudents(response.data.alunos);
      } catch (error) {
        setAlert("❌ Sistema inoperante! Tente novamente mais tarde ou contate o suporte.");
      }
    };
    getStudents();
  }, []);

  return (
    <>
      {students.length === 0 && (
        <p>Nenhum aluno cadastrado</p>
      )}

      {students.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Notas</th>
              <th>Frequência</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.nome}</td>
                <td>{student.notas.join(", ")}</td>
                <td>{student.frequencia}</td>
                <td>
                  <button
                    className="icon-button"
                    onClick={() => handleEditStudent(student)}
                    title="Editar aluno"
                  >
                    <Pencil size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
