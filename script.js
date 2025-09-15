
let listaProductos = [
    { nombre: "Casco Nolan X-804 RS U.C Checa", precio: 1700000 },
    { nombre: "Casco Nolan X-804 RS U.C C. Davies", precio: 1500000 },
    { nombre: "Casco Nolan X-804 RS U.C Silver", precio: 1800000 },
    { nombre: "Casco Nolan X-804 RS Ultra Carbon", precio: 1500000 },
    { nombre: "Casco Agv Pista GP RR Electrum", precio: 2500000 },
    { nombre: "Casco AGV Pista GP RR Ghiaccio LE", precio: 3500000 },
    { nombre: "Casco HJC C10 Solid S 10", precio: 500000 },
    { nombre: "Casco Kontrol Trooper Solid Mate", precio: 600000 },
    { nombre: "Casco Bell Qualifier Solid", precio: 300000 },
    { nombre: "Casco Spartan Draken S Solid A1 Mate", precio: 400000 },
    { nombre: "Casco Kontrol 878 Ortex Mate", precio: 600000 },
    { nombre: "Casco Shark - Ridill 2 S 20", precio: 700000 },
    { nombre: "Casco Airoh Commander 2 Gris Brillo", precio: 1000000 },
    { nombre: "Casco Airoh Commander 2 Negro Brillo", precio: 1200000 },
    { nombre: "Casco Icon Variant Pro Construct S 21 Gris", precio: 1000000 },
    { nombre: "Casco Airoh Commander 2 Doom Oro Mate", precio: 1500000 },
    { nombre: "Casco Airoh Commander 2 Reveal 40", precio: 1000000 },
    { nombre: "Casco Airoh Commander 2 Mavick Amarillo Mate", precio: 1000000 }
];


function añadirProducto(id) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    carrito.push(listaProductos[id]);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    alert(listaProductos[id].nombre + " agregado al carrito ");
}


function mostrarCarrito() {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    let contenedor = document.getElementById("carrito");
    contenedor.innerHTML = "<h2>Tu carrito:</h2>";

    let total = 0;
    carrito.forEach(producto => {
        contenedor.innerHTML += `<p>${producto.nombre} - $${producto.precio.toLocaleString()}</p>`;
        total += producto.precio;
    });

    if (carrito.length > 0) {
        contenedor.innerHTML += `<h3>Total: $${total.toLocaleString()}</h3>`;
    } else {
        contenedor.innerHTML = "<h3>Tu carrito está vacío 🛒</h3>";
    }
}


function comprar() {
    var Nombre;
    var Direccion;
    var Ciudad;

    Nombre = document.getElementById("Nombre").value
    Direccion = parseInt(document.getElementById("Direccion").value)
    Ciudad = document.getElementById("ciudad").value

    if (Ciudad == "Santa Fe"){
        alert("Es de Santa Fe")
    }

    if (Ciudad == "San Francisco"){
        alert("Es de San Francisco")
    }

    if (Ciudad == "Devoto"){
        alert("Es de Devoto")
    }
    if (Ciudad == "Cordoba"){
        alert("Es de Cordoba")
    }
    localStorage.removeItem("carrito"); 
    let contenedor = document.getElementById("carrito");
    contenedor.innerHTML = "<h3>¡Gracias por tu compra! 🏍️</h3>";

    setTimeout(() => {
        window.location.href = "index.html";
    }, 3000);
}
if (document.getElementById("carrito")) {
    mostrarCarrito();
}



