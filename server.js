const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// 5 disciplinas fixas
const disciplinas = [
    "Matemática:",
    "Português:",
    "História:",
    "Geografia:",
    "Biologia:"
];

// 3 alunos cadastrados
const alunos = [
    {
        id: 1,
        nome: "",
        notas: [],
        frequencia: null
    },
    {
        id: 2,
        nome: "",
        notas: [],
        frequencia: null
    },
    {
        id: 3,
        nome: "",
        notas: [],
        frequencia: null
    }
];

// GET /alunos - Listar alunos e disciplinas
app.get('/alunos', (req, res) => {
    return res.status(200).json({
        alunos: alunos,
        disciplinas: disciplinas
    });
});

// PUT /alunos/:id - Atualizar notas e frequência
app.put('/alunos/:aluno_id', (req, res) => {
    const alunoId = parseInt(req.params.aluno_id);
    const dados = req.body;

    // Encontrar o aluno
    const aluno = alunos.find(a => a.id === alunoId);
    if (!aluno) {
        return res.status(404).json({ erro: "Aluno não encontrado" });
    }

    // Verifica se nome foi enviado
    const nome = dados.nome;
    if (!nome || nome.trim() === "") {
        return res.status(422).json({ erro: "O nome do aluno é obrigatório" });
    }

    // Verifica se notas foi enviado
    const notas = dados.notas;
    if (!notas) {
        return res.status(400).json({ erro: "As notas devem ser enviadas" });
    }

    // Verifica se é uma lista
    if (!Array.isArray(notas)) {
        return res.status(400).json({ erro: "Notas deve ser uma lista com 5 valores" });
    }

    // Verifica quantidade de notas
    if (notas.length !== 5) {
        return res.status(400).json({ erro: "Devem existir exatamente 5 notas" });
    }

    // Verifica valores entre 0 e 10
    for (const nota of notas) {
        if (typeof nota !== 'number') {
            return res.status(400).json({ erro: "Todas as notas devem ser números" });
        }
        if (nota < 0 || nota > 10) {
            return res.status(400).json({ erro: "Notas devem estar entre 0 e 10" });
        }
    }

    // Verifica frequência
    const frequencia = dados.frequencia;
    if (frequencia === null || frequencia === undefined) {
        return res.status(400).json({ erro: "A frequência é obrigatória" });
    }

    if (typeof frequencia !== 'number') {
        return res.status(400).json({ erro: "Frequência deve ser um número" });
    }

    if (frequencia < 0 || frequencia > 100) {
        return res.status(400).json({ erro: "Frequência deve estar entre 0 e 100" });
    }

    // Atualizar dados do aluno
    aluno.nome = nome;
    aluno.notas = notas;
    aluno.frequencia = frequencia;

    return res.status(200).json({
        mensagem: `Dados de ${aluno.nome} atualizados com sucesso`,
        aluno: aluno
    });
});

// GET /estatisticas - Calcular estatísticas
app.get('/estatisticas', (req, res) => {
    // Verificar se todos os alunos têm dados preenchidos
    const alunosCompletos = alunos.filter(a => a.notas.length === 5 && a.frequencia !== null);

    if (alunosCompletos.length === 0) {
        return res.status(400).json({ erro: "Nenhum aluno com dados completos" });
    }

    // 1. Calcular média de cada aluno
    const resultadoAlunos = [];
    for (const aluno of alunosCompletos) {
        const media = aluno.notas.reduce((sum, nota) => sum + nota, 0) / aluno.notas.length;
        resultadoAlunos.push({
            nome: aluno.nome,
            media: Math.round(media * 100) / 100,
            frequencia: aluno.frequencia
        });
    }

    // 2. Calcular média geral da turma (média de todas as médias dos alunos)
    const todasMedias = resultadoAlunos.map(item => item.media);
    const mediaGeralTurma = todasMedias.reduce((sum, media) => sum + media, 0) / todasMedias.length;

    // 3. Calcular média por disciplina
    const mediasPorDisciplina = [];
    for (let i = 0; i < 5; i++) {
        const notasDisciplina = alunosCompletos.map(aluno => aluno.notas[i]);
        const mediaDisc = notasDisciplina.reduce((sum, nota) => sum + nota, 0) / notasDisciplina.length;
        mediasPorDisciplina.push({
            disciplina: disciplinas[i],
            media: Math.round(mediaDisc * 100) / 100
        });
    }

    // 4. Alunos com média ACIMA da média geral da turma
    const alunosAcimaMedia = [];
    for (const item of resultadoAlunos) {
        if (item.media > mediaGeralTurma) {
            alunosAcimaMedia.push({
                nome: item.nome,
                media: item.media
            });
        }
    }

    // 5. Alunos com frequência ABAIXO de 75%
    const alunosFrequenciaBaixa = [];
    for (const item of resultadoAlunos) {
        if (item.frequencia < 75) {
            alunosFrequenciaBaixa.push({
                nome: item.nome,
                frequencia: item.frequencia
            });
        }
    }

    // Retornar tudo
    return res.status(200).json({
        alunos: resultadoAlunos,
        media_geral_turma: Math.round(mediaGeralTurma * 100) / 100,
        media_por_disciplina: mediasPorDisciplina,
        alunos_acima_media: alunosAcimaMedia,
        alunos_frequencia_baixa: alunosFrequenciaBaixa
    });
});

const PORT = 3333;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
    console.log(`API disponível em http://localhost:${PORT}`);
});
