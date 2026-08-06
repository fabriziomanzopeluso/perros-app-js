let estado = {
    raza: "",
    fotos: []
};

function render() {
    const contenedor = document.getElementById("contenedor-resultados");

    contenedor.innerHTML = "";

    for (let i = 0; i < estado.fotos.length; i++) {
        let img = document.createElement("img");
        img.src = estado.fotos[i];
        img.width = 250;
        contenedor.appendChild(img);
    }
}

function buscarPerros() {

    estado.raza = document.getElementById("raza").value.toLowerCase();

    fetch(`https://dog.ceo/api/breed/${estado.raza}/images`)
        .then(function(response) {

            if (!response.ok) {
                throw new Error("Error " + response.status);
            }

            return response.json();

        })
        .then(function(datos) {

            if (datos.status == "success") {

                estado.fotos = datos.message;
                render();

            } else {

                estado.fotos = [];
                render();

                let contenedor = document.getElementById("contenedor-resultados");

                let mensaje = document.createElement("p");
                mensaje.textContent = "La raza ingresada no existe.";

                contenedor.appendChild(mensaje);
            }

        })
        .catch(function(error) {

            console.error("Error al realizar la petición:", error);

            estado.fotos = [];
            render();

            let contenedor = document.getElementById("contenedor-resultados");

            let mensaje = document.createElement("p");
            mensaje.textContent = "Ocurrió un error al conectarse con la API.";

            contenedor.appendChild(mensaje);

        });

}