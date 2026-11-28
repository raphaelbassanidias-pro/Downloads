// Este arquivo é usado pelo index.html e pelas páginas da pasta projetos/.
// Por isso, antes de usar um elemento, verificamos se ele existe na página.


// =======================
//   TEMA CLARO / ESCURO
//   (funciona em todas as páginas)
// =======================
// O Bootstrap troca as cores sozinho pelo atributo data-bs-theme do <html>

const html      = document.documentElement;
const btnTema   = document.getElementById("btnTema");
const iconeTema = btnTema.querySelector("i");

function aplicarTema(tema) {
    html.setAttribute("data-bs-theme", tema);

    // Ícone: sol no escuro (para ir ao claro) e lua no claro
    iconeTema.className = tema === "dark" ? "bi bi-sun" : "bi bi-moon";

    localStorage.setItem("tema", tema); // lembra a escolha entre as páginas
}

btnTema.addEventListener("click", () => {
    const atual = html.getAttribute("data-bs-theme");
    aplicarTema(atual === "dark" ? "light" : "dark");
});

// Ao abrir a página, usa o tema salvo (ou escuro por padrão)
aplicarTema(localStorage.getItem("tema") || "dark");


// =======================
//   GALERIA (só no index)
// =======================

const projetos   = document.querySelectorAll("#projetos li");
const miniaturas = document.querySelectorAll(".gallery img");

if (projetos.length > 0) {

    const featuredImage = document.getElementById("featuredImage");
    const featuredTitle = document.getElementById("featuredTitle");
    const featuredDesc  = document.getElementById("featuredDesc");
    const featuredLink  = document.getElementById("featuredLink");

    // Recebe a posição (índice) do projeto e atualiza o destaque
    function mostrarProjeto(indice) {

        const item = projetos[indice];

        featuredImage.src       = item.dataset.image;
        featuredTitle.innerText = item.innerText;
        featuredDesc.innerText  = item.dataset.desc;
        featuredLink.href       = item.dataset.link; // página de descrição do projeto

        // Remove o "active" de todos e coloca só no selecionado
        projetos.forEach(p => p.classList.remove("active"));
        miniaturas.forEach(m => m.classList.remove("active"));

        item.classList.add("active");
        miniaturas[indice].classList.add("active");
    }

    // Clique na lista lateral
    projetos.forEach((item, indice) => {
        item.addEventListener("click", () => mostrarProjeto(indice));
    });

    // Clique nas miniaturas
    miniaturas.forEach(img => {
        img.addEventListener("click", () => mostrarProjeto(img.dataset.index));
    });

    // Busca: esconde os projetos cujo nome não contém o texto digitado
    document.getElementById("busca").addEventListener("input", (e) => {

        const texto = e.target.value.toLowerCase();

        projetos.forEach((item, indice) => {
            const combina = item.innerText.toLowerCase().includes(texto);
            item.style.display = combina ? "" : "none";
            miniaturas[indice].style.display = combina ? "" : "none";
        });
    });
}


// =======================
//   FORMULÁRIO DE CONTATO (só no index)
// =======================

const formContato = document.getElementById("formContato");

if (formContato) {

    formContato.addEventListener("submit", (e) => {

        e.preventDefault(); // não recarrega a página

        alert("Mensagem enviada! Obrigado pelo contato.");

        formContato.reset();

        // Fecha o modal usando o próprio Bootstrap
        bootstrap.Modal.getInstance(document.getElementById("modalContato")).hide();
    });
}
