document.addEventListener("DOMContentLoaded", () => {
    console.log("Aplicação carregada com sucesso.");

    const header = document.querySelector("header");

    // Cria o botão de alternar tema
    const btnTema = document.createElement("button");
    btnTema.innerText = "Alternar Contraste";
    btnTema.style.marginTop = "15px";
    btnTema.style.padding = "8px 16px";
    btnTema.style.cursor = "pointer";
    btnTema.style.border = "none";
    btnTema.style.borderRadius = "4px";
    btnTema.style.backgroundColor = "#fff";
    btnTema.style.color = "#333";
    btnTema.style.fontWeight = "bold";

    header.appendChild(btnTema);

    // Evento para alternar o modo escuro/claro
    btnTema.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
    });
});
