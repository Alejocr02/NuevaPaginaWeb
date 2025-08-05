// Carrito funcional con localStorage y notificación
function getCarrito() {
    return JSON.parse(localStorage.getItem('carrito')) || [];
}
function setCarrito(arr) {
    localStorage.setItem('carrito', JSON.stringify(arr));
}

function renderCarrito() {
    let carrito = getCarrito();
    const lista = document.getElementById('carrito-lista');
    const total = document.getElementById('carrito-total');
    if (!lista || !total) return;
    lista.innerHTML = '';
    let suma = 0;
    carrito.forEach((item, idx) => {
        const div = document.createElement('div');
        div.className = 'producto-card';
        div.innerHTML = `
            <img src="${item.imagen}" alt="${item.nombre}" class="producto-img">
            <h3>${item.nombre}</h3>
            <p>${item.descripcion}</p>
            <span>$${item.precio}</span>
            <button class="btn" onclick="eliminarDelCarrito(${idx})">Eliminar</button>
        `;
        lista.appendChild(div);
        suma += item.precio;
    });
    total.textContent = suma;
}

window.eliminarDelCarrito = function(idx) {
    let carrito = getCarrito();
    carrito.splice(idx, 1);
    setCarrito(carrito);
    renderCarrito();
}

document.addEventListener('DOMContentLoaded', () => {
    renderCarrito();
    const vaciarBtn = document.getElementById('vaciar-carrito');
    if (vaciarBtn) {
        vaciarBtn.addEventListener('click', () => {
            setCarrito([]);
            renderCarrito();
        });
    }
});

// Notificación flotante
function mostrarNotificacion(mensaje) {
    let notif = document.createElement('div');
    notif.className = 'notificacion-carrito';
    notif.textContent = mensaje;
    document.body.appendChild(notif);
    setTimeout(() => {
        notif.classList.add('visible');
    }, 10);
    setTimeout(() => {
        notif.classList.remove('visible');
        setTimeout(() => notif.remove(), 300);
    }, 1800);
}

// Permitir agregar desde cualquier página
window.agregarAlCarrito = function(producto) {
    let carrito = getCarrito();
    carrito.push(producto);
    setCarrito(carrito);
    mostrarNotificacion('¡Producto añadido al carrito!');
}

// Sincronizar carrito con localStorage en cada carga de página
window.addEventListener('storage', function(e) {
    if (e.key === 'carrito') {
        renderCarrito();
    }
});

// Al cargar la página del carrito, forzar recarga de datos desde localStorage
if (window.location.pathname.includes('carrito.html')) {
    document.addEventListener('DOMContentLoaded', () => {
        renderCarrito();
    });
}
