const productsContainer = document.getElementById("products-container")
const cartContainer = document.getElementById("carrito")
const totalSpan = document.getElementById("total")

let productos = []
let cartProducts = JSON.parse(localStorage.getItem("cartProducts")) || []

// 🔵 FETCH productos (tu JSON)
fetch("./assets/js/productos.json")
    .then(res => res.json())
    .then(data => {
        productos = data
        renderProductos()
    })

// 🟢 Render productos
function renderProductos() {
    productsContainer.innerHTML = ""

    productos.forEach(producto => {
        const card = document.createElement("div")
        card.classList.add("product-card")

        card.innerHTML = `
        <img src="${producto.imagen}">
        <h3>${producto.nombre}</h3>
        <p>$${producto.precio}</p>
        <button class="productoAgregar" data-id="${producto.id}">Agregar</button>
    `

        productsContainer.appendChild(card)
    })
}

// 🟡 Agregar producto
productsContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("productoAgregar")) {
        const id = parseInt(e.target.dataset.id)
        const producto = productos.find(p => p.id === id)

        const existe = cartProducts.find(p => p.id === id)

        if (existe) {
            existe.cantidad++
        } else {
            cartProducts.push({ ...producto, cantidad: 1 })
        }

        guardarCarrito()
        renderCarrito()

        // 🔔 Toast
        Toastify({
            text: `${producto.nombre} agregado al carrito`,
            duration: 1500,
            gravity: "top",
            position: "right",
            style: {
                background: "#45d0d4"
            }
        }).showToast()
    }
})

// 🔴 Render carrito
function renderCarrito() {
    cartContainer.innerHTML = ""

    cartProducts.forEach(producto => {
        const div = document.createElement("div")
        div.classList.add("cart-item")

        div.innerHTML = `
        <div>
        <strong>${producto.nombre}</strong>
        <p>$${producto.precio} x ${producto.cantidad}</p>
        </div>

        <div class="cart-controls">
        <button class="sumar" data-id="${producto.id}">+</button>
        <button class="restar" data-id="${producto.id}">-</button>
        <button class="eliminar" data-id="${producto.id}">X</button>
        </div>
    `

        cartContainer.appendChild(div)
    })

    actualizarTotal()
}

// 🟠 Eventos carrito
cartContainer.addEventListener("click", (e) => {
    const id = parseInt(e.target.dataset.id)
    const producto = cartProducts.find(p => p.id === id)

    if (!producto) return

    if (e.target.classList.contains("sumar")) {
        producto.cantidad++
    }

    if (e.target.classList.contains("restar")) {
        producto.cantidad--
        if (producto.cantidad <= 0) {
            cartProducts = cartProducts.filter(p => p.id !== id)
        }
    }

    if (e.target.classList.contains("eliminar")) {
        cartProducts = cartProducts.filter(p => p.id !== id)

        Toastify({
            text: "Producto eliminado",
            duration: 1200,
            gravity: "top",
            position: "right",
            style: {
                background: "#f44336"
            }
        }).showToast()
    }

    guardarCarrito()
    renderCarrito()
})

// 💾 Guardar
function guardarCarrito() {
    localStorage.setItem("cartProducts", JSON.stringify(cartProducts))
}

// 💰 Total
function actualizarTotal() {
    const total = cartProducts.reduce((acc, prod) => {
        return acc + prod.precio * prod.cantidad
    }, 0)

    totalSpan.textContent = total
}

// 🚀 Init carrito
renderCarrito()