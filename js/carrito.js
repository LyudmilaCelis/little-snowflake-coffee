
const contenedorCarrito = document.getElementById("cart-container");

function mostrarCarrito() {
    const carrito = obtenerCarrito();

    contenedorCarrito.innerHTML = "";

    // Comprobar si el carrito está vacío
    if (carrito.length === 0) {
        contenedorCarrito.innerHTML = `
            <div class="cart-empty">
                <h2>Tu carrito está vacío</h2>
                <p>¡Todavía no agregaste ningún producto!</p>
                <a href="../index.html#productos" class="btn btn-primary">
                    Ver productos
                </a>
            </div>
        `;
        return;
    }

    let total = 0;

    carrito.forEach(producto => {
        const subtotal = producto.precio * producto.cantidad;
        total += subtotal;

        const elemento = document.createElement("article");
        elemento.classList.add("cart-item");

        elemento.innerHTML = `
            <div>
                <h3>${producto.nombre}</h3>
                <p>Precio: ${producto.precio.toLocaleString("es-AR", {
                    style: "currency",
                    currency: "ARS",
                    maximumFractionDigits: 0
                })}</p>
                <p>Subtotal: ${subtotal.toLocaleString("es-AR", {
                    style: "currency",
                    currency: "ARS",
                    maximumFractionDigits: 0
                })}</p>
            </div>

            <div class="cart-actions">
                <button class="decrease">−</button>
                <span>${producto.cantidad}</span>
                <button class="increase">+</button>
                <button class="remove">Eliminar</button>
            </div>
        `;

        elemento.querySelector(".decrease").addEventListener("click", () => {
            cambiarCantidad(producto.id, -1);
        });

        elemento.querySelector(".increase").addEventListener("click", () => {
            cambiarCantidad(producto.id, 1);
        });

        elemento.querySelector(".remove").addEventListener("click", () => {
            eliminarProducto(producto.id);
        });

        contenedorCarrito.appendChild(elemento);
    });

    const totalElemento = document.createElement("div");
    totalElemento.classList.add("cart-total");

    totalElemento.innerHTML = `
        <h2>Total: ${total.toLocaleString("es-AR", {
            style: "currency",
            currency: "ARS",
            maximumFractionDigits: 0
        })}</h2>
    `;

    contenedorCarrito.appendChild(totalElemento);
}


// Aumentar o disminuir la cantidad de un producto
function cambiarCantidad(id, cambio) {
    const carrito = obtenerCarrito();

    const producto = carrito.find(item => item.id === id);

    if (producto) {
        producto.cantidad += cambio;

        if (producto.cantidad <= 0) {
            eliminarProducto(id);
            return;
        }
    }

    guardarCarrito(carrito);
    actualizarContadorCarrito();
    mostrarCarrito();
}


// Eliminar un producto del carrito
function eliminarProducto(id) {
    const carrito = obtenerCarrito();

    const nuevoCarrito = carrito.filter(item => item.id !== id);

    guardarCarrito(nuevoCarrito);
    actualizarContadorCarrito();
    mostrarCarrito();
}


// Mostrar el carrito al abrir la página
mostrarCarrito();
actualizarContadorCarrito();
