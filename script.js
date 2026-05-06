function cargarNoticias() {
    const contenedor = document.getElementById("contenedorNoticias");
    contenedor.innerHTML = "<p>Cargando noticias...</p>";

    fetch("https://hn.algolia.com/api/v1/search?tags=story")
        .then(response => {
            if (!response.ok) {
                throw new Error("Error en la respuesta");
            }
            return response.json();
        })
        .then(data => {
            console.log(data);

            contenedor.innerHTML = "";

            if (!data.hits || data.hits.length === 0) {
                contenedor.innerHTML = "<p>No hay noticias disponibles</p>";
                return;
            }

            data.hits.forEach(noticia => {
                const div = document.createElement("div");
                div.classList.add("noticia");

                div.innerHTML = `
                    <h2 onclick="window.open('${noticia.url}', '_blank')">
                        ${noticia.title || "Sin título"}
                    </h2>
                    <p>Autor: ${noticia.author}</p>
                `;

                contenedor.appendChild(div);
            });
        })
        .catch(error => {
            console.error("Error real:", error);
            contenedor.innerHTML = "<p>Error al cargar noticias</p>";
        });
}

cargarNoticias();