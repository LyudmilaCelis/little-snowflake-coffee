
const contenedorProductos = document.getElementById("products-container");
if (!contenedorProductos) {
    console.error("No se encontró el contenedor de productos.");
}

async function cargarProductos() {
    try {
        const respuesta = await fetch("data/productos.json");

        if (!respuesta.ok) {
            throw new Error("No se pudieron cargar los productos.");
        }

        const productos = await respuesta.json();

        productos.forEach(producto => {
            const tarjeta = document.createElement("article");
            tarjeta.classList.add("product-card");

            tarjeta.innerHTML = `
                <img src="${producto.imagen}" alt="${producto.nombre}">

                <div class="product-info">
                    <h3>${producto.nombre}</h3>
                    <p>${producto.descripcion}</p>

                    <p class="product-price">
                        ${producto.precio.toLocaleString("es-AR", {
                            style: "currency",
                            currency: "ARS",
                            maximumFractionDigits: 0
                        })}
                    </p>

                    <button class="btn btn-primary add-to-cart">
                        Agregar al carrito
                    </button>
                </div>
            `;

            const boton = tarjeta.querySelector(".add-to-cart");

            boton.addEventListener("click", () => {
                agregarAlCarrito(producto);
            });

            contenedorProductos.appendChild(tarjeta);
        });

    } catch (error) {
        console.error("Error:", error);
        contenedorProductos.innerHTML =
            "<p>No se pudieron cargar los productos.</p>";
    }
}

cargarProductos();
