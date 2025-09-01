fetch("menu.json")
  .then(response => response.json())
  .then(data => {
    const nav = document.createElement("nav");

    data.menu.forEach(item => {
      const link = document.createElement("a");
      link.href = item.link;
      link.textContent = item.nome;
      nav.appendChild(link);
    });

    document.body.prepend(nav);
  })
  .catch(error => console.error("Erro ao carregar menu:", error));
