const API_URL_ALUNOS = "http://localhost:5093/api/alunos";
const API_URL_LIVROS = "http://localhost:5093/api/livros";

const btnInicio = document.getElementById("btnInicio");
const btnListarAlunos = document.getElementById("btnListarAlunos");
const btnListarLivros = document.getElementById("btnListarLivros");
const resultado = document.getElementById("resultado");

async function buscarAlunos() {
    try {
        resultado.textContent = "Carregando alunos...";

        const resposta = await fetch(API_URL_ALUNOS);

        if (!resposta.ok) {
            throw new Error("Não foi possível buscar os alunos.");
        }

        const alunos = await resposta.json();
        exibirAlunos(alunos);
    } catch (erro) {
        console.error(erro);
        resultado.innerHTML = '<p class="mensagem erro">Erro ao carregar os alunos.</p>';
    }
}

function exibirAlunos(alunos) {
    resultado.innerHTML = "";

    if (!Array.isArray(alunos) || alunos.length === 0) {
        resultado.textContent = "Nenhum aluno encontrado.";
        return;
    }

    resultado.innerHTML = `
        <h2 class="titulo-secao">Alunos cadastrados</h2>
        <div class="lista" id="listaAlunos"></div>
    `;

    const lista = document.getElementById("listaAlunos");

    alunos.forEach(aluno => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${escapeHtml(aluno.nome) || "Aluno"}</h3>
            <p><strong>Matrícula:</strong> ${escapeHtml(aluno.matricula) || "-"}</p>
            <p><strong>E-mail:</strong> ${escapeHtml(aluno.email) || "-"}</p>
            <p><strong>Telefone:</strong> ${escapeHtml(aluno.telefone) || "-"}</p>
            <p><strong>Nascimento:</strong> ${escapeHtml(aluno.dataNascimento) || "-"}</p>
        `;

        lista.appendChild(card);
    });
}

async function buscarLivros() {
    try {
        resultado.textContent = "Carregando livros...";

        const resposta = await fetch(API_URL_LIVROS);

        if (!resposta.ok) {
            throw new Error("Não foi possível buscar os livros.");
        }

        const livros = await resposta.json();
        exibirLivros(livros);
    } catch (erro) {
        console.error(erro);
        resultado.innerHTML = '<p class="mensagem erro">Erro ao carregar os livros.</p>';
    }
}

function exibirLivros(livros) {
    resultado.innerHTML = "";

    if (!Array.isArray(livros) || livros.length === 0) {
        resultado.textContent = "Nenhum livro encontrado.";
        return;
    }

    resultado.innerHTML = `
        <h2 class="titulo-secao">Livros cadastrados</h2>
        <div class="lista" id="listaLivros"></div>
    `;

    const lista = document.getElementById("listaLivros");

    livros.forEach(livro => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${escapeHtml(livro.titulo) || "Livro"}</h3>
            <p><strong>Autor:</strong> ${escapeHtml(livro.autor) || "-"}</p>
            <p><strong>Editora:</strong> ${escapeHtml(livro.editora) || "-"}</p>
            <p><strong>Ano:</strong> ${escapeHtml(livro.anoPublicacao) || "-"}</p>
        `;

        lista.appendChild(card);
    });
}

function escapeHtml(valor) {
    if (valor === null || valor === undefined) return "";

    return String(valor)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function mostrarInicio() {
    resultado.innerHTML = "";
}

btnInicio.addEventListener("click", mostrarInicio);
btnListarAlunos.addEventListener("click", buscarAlunos);
btnListarLivros.addEventListener("click", buscarLivros);