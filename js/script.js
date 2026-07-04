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

function buscar() {

    estado.raza = document.getElementById("raza").value;

    estado.fotos = [
        "https://tse4.mm.bing.net/th/id/OIP.Eyl8ic_Z3pyVt5LmrTpHLAHaEo?rs=1&pid=ImgDetMain&o=7&rm=3",
        "https://www.k9web.com/wp-content/uploads/2022/09/side-view-of-beagle-dog.jpg",
        "https://jacobsonkennel.com/wp-content/uploads/2023/07/BlueTick-Beagle-Male-1-1024x652.jpg"
    ];

    render();
}