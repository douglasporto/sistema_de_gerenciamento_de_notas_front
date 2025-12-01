import { useState, useEffect } from "react";
import { useAlert } from "../hooks/ProviderAlert";
import { api } from "../services/api";

export function StudentEdit({ studentEdit, handleCancelEdit }) {
  const { setAlert, setSuccess } = useAlert();

  useEffect(() => {
    setFormData({
      id: studentEdit.id,
      nome: studentEdit.nome,
      notas: studentEdit.notas,
      frequencia: studentEdit.frequencia,
    });
  }, [studentEdit]);

  const [materials, setMaterials] = useState(["", "", "", "", ""]);
  const [formData, setFormData] = useState({
    id: "",
    nome: "",
    notas: ["", "", "", "", ""],
    frequencia: "",
  });
  // Carregar alunos + disciplinas
  useEffect(() => {
    const getMaterials = async () => {
      try {
        const response = await api.get("/alunos");
        setMaterials(response.data.disciplinas);
      } catch (error) {
        setAlert("❌ Sistema inoperante! Tente novamente mais tarde ou contate o suporte.");
      }
    };
    getMaterials();
  }, []);

  // Atualizar campo do formulário
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Atualizar notas
  const handleNotaChange = (index, value) => {
    const newGrades = [...formData.notas];
    newGrades[index] = value;
    setFormData({ ...formData, notas: newGrades });
  };

  // Validar e enviar dados (PUT)
  const saveStudent = async () => {
    // Limpar mensagens anteriores
    setAlert("");
    setSuccess("");

    // Validações
    if (!formData.nome.trim()) {
      setAlert("⚠️ Por favor, preencha o nome do aluno!");
      return;
    }

    if (formData.notas.some((grade) => grade === "" || grade === null)) {
      setAlert("⚠️ Por favor, preencha todas as 5 notas!");
      return;
    }

    if (formData.notas.some((grade) => Number(grade) < 0 || Number(grade) > 10)) {
      setAlert("⚠️ As notas devem estar entre 0 e 10!");
      return;
    }

    if (formData.frequencia === "" || formData.frequencia === null) {
      setAlert("⚠️ Por favor, preencha a frequência!");
      return;
    }

    if (Number(formData.frequencia) < 0 || Number(formData.frequencia) > 100) {
      setAlert("⚠️ A frequência deve estar entre 0 e 100%!");
      return;
    }

    // Enviar dados
    try {
    await api.put(`/alunos/${formData.id}`, {
      nome: formData.nome,
      notas: formData.notas.map((n) => Number(n)),
      frequencia: Number(formData.frequencia),
    });
    handleCancelEdit();
    setSuccess("✅ Aluno salvo com sucesso!");
    } catch (error) {
      setAlert("❌ Erro ao salvar aluno!");
    }
  };

  return (
    <>
      <label>ID do aluno</label>
        <input
          type="number"
          name="id"
          value={formData.id}
          onChange={handleChange}
          disabled
        />

        <label>Nome:</label>
        <input
          type="text"
          name="nome"
          value={formData.nome}
          onChange={handleChange}
          placeholder="Digite o nome do aluno"
        />

        <h3>Matérias e Notas</h3>

        <div className="lista-materias">
          {materials?.map((material, index) => (
            <div key={index} className="linha-materia">
              <span className="nome-materia">{material}</span>

              <input
                type="number"
                min="0"
                max="10"
                step="0.1"
                value={formData.notas[index]}
                onChange={(e) => handleNotaChange(index, e.target.value)}
                className="input-nota"
              />
            </div>
          ))}
        </div>

        <label>
          <h3>Frequência (%):</h3>
          <input
            type="number"
            name="frequencia"
            value={formData.frequencia}
            onChange={handleChange}
            placeholder="Digite a frequência (0-100)"
          />
        </label>
        <button onClick={saveStudent}>💾 Salvar Aluno</button>
        <button className="button-cancel" onClick={handleCancelEdit}>🔙 Voltar</button>
    </>
  );
}
