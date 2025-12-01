import { useAlert } from "../hooks/ProviderAlert";
import { api } from "../services/api";
import { useState } from "react";

export function Statistics() {
  const [statistic, setStatistic] = useState(null);
  const { setAlert, setSuccess } = useAlert();

  // Carregar estatísticas
  const makeStatistic = async () => {
    setAlert("");
    setSuccess("");

    try {
      const response = await api.get("/estatisticas");
      setStatistic(response.data);
    } catch (error) {
      setAlert("❌ Erro ao gerar estatísticas!");
    }
  };

  return (
    <>
      <h2>📊 Estatísticas</h2>
      <button onClick={makeStatistic}>📈 Gerar Estatísticas</button>

      {statistic && (
        <div className="estatisticas">
          <h3>Geração final informações consolidadas:</h3>

          {/* Mostrar lista dos alunos no formato EXATO */}
          {/* {students?.map((a, i) => (
            <p key={i}>
              {a.nome} – {a.notas.join(" – ")} – {a.frequencia}%
            </p>
          ))} */}

          <strong>Média da turma em cada disciplina:</strong>
          <p>
          {statistic?.media_por_disciplina
            ?.map((d) => (
              <li key={d.disciplina}>
                {d.disciplina}  {d.media.toFixed(2)}%
              </li>
            ))
          }
          </p>

          <p>
            <strong>Lista de alunos com média acima da média da turma:</strong>
            {statistic?.alunos_acima_media?.length > 0
              ? statistic?.alunos_acima_media?.map((a) => a?.nome).join(", ")
              : "Nenhum aluno acima da média"}
          </p>

          <p>
            <strong>Lista de alunos com frequência abaixo de 75%:</strong>
            {statistic.alunos_frequencia_baixa.length > 0
              ? statistic.alunos_frequencia_baixa
                  ?.map((a) => a?.nome)
                  .join(", ")
              : "Nenhum aluno com frequência baixa"}
          </p>
        </div>
      )}
    </>
  );
}
