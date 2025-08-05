// Slider simple para la sección de eventos
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let currentSlide = 0;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
}

if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    });
    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    });
    showSlide(currentSlide);
}

// Scroll suave para navegación
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Carrito simple (solo para demo en index)
let cartCount = 0;
const cartIcon = document.querySelector('.icon-cart');
const addCartBtns = document.querySelectorAll('.add-cart');
addCartBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        cartCount++;
        if (cartIcon) cartIcon.textContent = `🛒 (${cartCount})`;
    });
});

// Búsqueda (alerta simple)
const searchIcon = document.querySelector('.icon-search');
if (searchIcon) {
    searchIcon.addEventListener('click', () => {
        alert('Función de búsqueda próximamente.');
    });
}

// Enviar formulario de contacto
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('¡Gracias por contactarnos! Te responderemos pronto.');
        contactForm.reset();
    });
}

// Función para obtener datos del producto desde la tarjeta
function getProductoDeCard(card) {
    return {
        nombre: card.querySelector('h3').textContent,
        descripcion: card.querySelector('p').textContent,
        precio: parseFloat(card.querySelector('span').textContent.replace('$','')),
        imagen: card.querySelector('img') ? card.querySelector('img').src : '',
        categoria: card.getAttribute('data-categoria') || '',
        marca: card.getAttribute('data-marca') || ''
    };
}

// Notificación flotante visual para agregar al carrito
(function(){
    if (!document.getElementById('notificacion-carrito-style')) {
        const style = document.createElement('style');
        style.id = 'notificacion-carrito-style';
        style.innerHTML = `
        .notificacion-carrito {
            position: fixed;
            top: 30px;
            right: 30px;
            background: linear-gradient(90deg, #222 60%, #b30000 100%);
            color: #fff;
            padding: 1rem 2.2rem;
            border-radius: 18px;
            font-size: 1.1rem;
            font-weight: bold;
            box-shadow: 0 4px 24px rgba(34,34,34,0.18);
            opacity: 0;
            pointer-events: none;
            z-index: 9999;
            transition: opacity 0.3s, transform 0.3s;
            transform: translateY(-20px);
        }
        .notificacion-carrito.visible {
            opacity: 1;
            transform: translateY(0);
        }
        `;
        document.head.appendChild(style);
    }
})();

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

// Asegura que window.agregarAlCarrito esté disponible y funcional en todas las páginas
window.agregarAlCarrito = function(producto) {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    carrito.push(producto);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    mostrarNotificacion('¡Producto añadido al carrito!');
};

// Asignar evento a todos los botones de agregar al carrito
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.add-cart').forEach(btn => {
        btn.onclick = function(e) {
            e.preventDefault();
            const card = btn.closest('.producto-card');
            if (!card) return;
            const producto = {
                nombre: card.querySelector('h3')?.textContent || '',
                descripcion: card.querySelector('p')?.textContent || '',
                precio: parseFloat(card.querySelector('span')?.textContent.replace('$','') || '0'),
                imagen: card.querySelector('img') ? card.querySelector('img').src : '',
                categoria: card.getAttribute('data-categoria') || '',
                marca: card.getAttribute('data-marca') || ''
            };
            window.agregarAlCarrito(producto);
        };
    });
    // Marcar el enlace activo en el header
    const path = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === path) {
            link.classList.add('active');
            link.setAttribute('data-active', 'true');
        } else {
            link.classList.remove('active');
            link.removeAttribute('data-active');
        }
    });
});

// FILTROS FUNCIONALES PARA TIENDA
document.addEventListener('DOMContentLoaded', () => {
    const productos = Array.from(document.querySelectorAll('.producto-card'));
    const buscar = document.getElementById('buscar');
    const categoria = document.getElementById('categoria');
    const marca = document.getElementById('marca');
    const ordenar = document.getElementById('ordenar');
    const limpiar = document.getElementById('limpiar-filtros');

    function filtrarProductos() {
        let texto = buscar.value.toLowerCase();
        let cat = categoria.value;
        let mar = marca.value;
        let ord = ordenar.value;
        let filtrados = productos.filter(card => {
            let nombre = card.querySelector('h3')?.textContent.toLowerCase() || '';
            let desc = card.querySelector('p')?.textContent.toLowerCase() || '';
            let matchTexto = nombre.includes(texto) || desc.includes(texto);
            let matchCat = !cat || card.dataset.categoria === cat;
            let matchMar = !mar || card.dataset.marca === mar;
            return matchTexto && matchCat && matchMar;
        });
        // Oculta todos
        productos.forEach(card => card.style.display = 'none');
        // Ordena
        if (ord === 'precio-asc' || ord === 'precio-desc') {
            filtrados.sort((a, b) => {
                let pa = parseFloat(a.querySelector('span')?.textContent.replace('$','') || '0');
                let pb = parseFloat(b.querySelector('span')?.textContent.replace('$','') || '0');
                return ord === 'precio-asc' ? pa - pb : pb - pa;
            });
        } else if (ord === 'nombre') {
            filtrados.sort((a, b) => {
                let na = a.querySelector('h3')?.textContent.toLowerCase() || '';
                let nb = b.querySelector('h3')?.textContent.toLowerCase() || '';
                return na.localeCompare(nb);
            });
        }
        // Muestra filtrados en orden
        const lista = document.getElementById('productos-lista');
        filtrados.forEach(card => lista.appendChild(card));
        filtrados.forEach(card => card.style.display = 'flex');
    }

    [buscar, categoria, marca, ordenar].forEach(el => {
        if (el) el.addEventListener('input', filtrarProductos);
    });
    if (limpiar) {
        limpiar.addEventListener('click', () => {
            buscar.value = '';
            categoria.value = '';
            marca.value = '';
            ordenar.value = '';
            filtrarProductos();
        });
    }
    filtrarProductos();
});

// Inicializar eventos al cargar
window.addEventListener('DOMContentLoaded', asignarBotonesCarrito);
