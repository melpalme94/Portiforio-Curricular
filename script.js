document.addEventListener("DOMContentLoaded", () => {
  fetch("data.json")
    .then(res => res.json())
    .then(data => {
      // Dados pessoais
      document.getElementById("nome").textContent = data.nome;
      document.getElementById("cargo").textContent = data.cargo;
      document.getElementById("localizacao").textContent = data.localizacao;
      document.getElementById("telefone").textContent = data.telefone;
      document.getElementById("email").textContent = data.email;

      // Skills
      let skillsDiv = document.getElementById("skills");
      data.skills.forEach(skill => {
        let p = document.createElement("p");
        p.textContent = skill;
        skillsDiv.appendChild(p);
      });

      // Idiomas
      let idiomasDiv = document.getElementById("idiomas");
      data.idiomas.forEach(idioma => {
        let p = document.createElement("p");
        p.textContent = idioma;
        idiomasDiv.appendChild(p);
      });

      // Portfólio
      let portfolioDiv = document.getElementById("portfolio");
      data.portfolio.forEach(projeto => {
        let link = document.createElement("a");
        link.href = projeto.link;
        link.textContent = projeto.nome;
        link.target = "_blank";
        portfolioDiv.appendChild(link);
        portfolioDiv.appendChild(document.createElement("br"));
      });

      // Experiência
      let experienciaDiv = document.getElementById("experiencia");
      data.experiencia.forEach(exp => {
        let p = document.createElement("p");
        p.innerHTML = `<strong>${exp.empresa}</strong> - ${exp.cargo} <br> ${exp.periodo}`;
        experienciaDiv.appendChild(p);
      });
    });

  // Função acordeão
  const headers = document.querySelectorAll(".accordion-header");
  headers.forEach(header => {
    header.addEventListener("click", () => {
      const content = header.nextElementSibling;
      content.style.display = content.style.display === "block" ? "none" : "block";
    });
  });
});
