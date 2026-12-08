const API_URL_ALUNOS = "http://localhost:5093/api/alunos";
const API_URL_LIVROS = "http://localhost:5093/api/livros";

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

    }
    catch (erro) {

        console.error("Erro ao buscar alunos:", erro);

        resultado.textContent =
            "Erro ao carregar os alunos. Verifique se a API está funcionando.";

    }

}


function exibirAlunos(alunos) {

    resultado.innerHTML = "";

    if (alunos.length === 0) {

        resultado.textContent = "Nenhum aluno encontrado.";

        return;

    }

    const titulo = document.createElement("h2");

    titulo.textContent = "Alunos cadastrados";

    resultado.appendChild(titulo);

    alunos.forEach(aluno => {

        const card = document.createElement("div");

        card.classList.add("card-aluno");

        const nome = document.createElement("h3");

        nome.textContent = aluno.nome;

        const matricula = document.createElement("p");

        matricula.textContent = "Matrícula: " + aluno.matricula;

        const email = document.createElement("p");

        email.textContent = "E-mail: " + aluno.email;

        const telefone = document.createElement("p");

        telefone.textContent = "Telefone: " + aluno.telefone;

        const dataNascimento = document.createElement("p");

        dataNascimento.textContent = "Data de nascimento: " + aluno.dataNascimento;

        card.appendChild(nome);

        card.appendChild(matricula);

        card.appendChild(email);

        card.appendChild(telefone);

        card.appendChild(dataNascimento);

        resultado.appendChild(card);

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

    }
    catch (erro) {

        console.error("Erro ao buscar livros:", erro);

        resultado.textContent =
            "Erro ao carregar os livros. Verifique se a API está funcionando.";

    }

}



function exibirLivros(livros) {

    resultado.innerHTML = "";

    if (livros.length === 0) {

        resultado.textContent = "Nenhum livro encontrado.";

        return;

    }

    const titulo = document.createElement("h2");

    titulo.textContent = "Livros cadastrados";

    resultado.appendChild(titulo);

    livros.forEach(livro => {

        const card = document.createElement("div");

        card.classList.add("card-livro");

        const tituloLivro = document.createElement("h3");

        tituloLivro.textContent = livro.titulo;

        const editora = document.createElement("p");

        editora.textContent = "Editora: " + livro.editora;

        const autora = document.createElement("p");

        autora.textContent = "Autora: " + livro.autora;

        const isbn = document.createElement("p");

        isbn.textContent = "ISBN: " + livro.isbn;

        const quantidadeTotal = document.createElement("p");

        quantidadeTotal.textContent = "Quantidade total: " + livro.quantidadeTotal;

        const quantidadeDisponivel = document.createElement("p");

        quantidadeDisponivel.textContent = "Quantidade disponível: " + livro.quantidadeDisponivel;

        card.appendChild(tituloLivro);

        card.appendChild(editora);

        card.appendChild(autora);

        card.appendChild(isbn);

        card.appendChild(quantidadeTotal);

        card.appendChild(quantidadeDisponivel);

        resultado.appendChild(card);

    });

}



btnListarAlunos.addEventListener("click", buscarAlunos);

btnListarLivros.addEventListener("click", buscarLivros);
