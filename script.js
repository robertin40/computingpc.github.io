// ===== PRODUCTOS POR CATEGORÍA =====
const productosData = {
    laptops: [
        { id: 1, nombre: 'Laptop Gaming Pro RTX 4090', precio: 2499, categoria: 'Laptop de alto rendimiento', icon: 'fas fa-laptop' },
        { id: 2, nombre: 'ASUS ROG Zephyrus G15', precio: 3199, categoria: 'Gamer ultra portátil', icon: 'fas fa-laptop' },
        { id: 3, nombre: 'Apple MacBook Pro 16"', precio: 2499, categoria: 'Profesional Apple', icon: 'fas fa-laptop' },
        { id: 4, nombre: 'Lenovo ThinkPad X1', precio: 1899, categoria: 'Corporativa', icon: 'fas fa-laptop' },
        { id: 5, nombre: 'Dell XPS 15', precio: 2099, categoria: 'Laptop premium', icon: 'fas fa-laptop' },
        { id: 6, nombre: 'Razer Blade 14"', precio: 2599, categoria: 'Gaming portátil', icon: 'fas fa-laptop' },
        { id: 7, nombre: 'HP Pavilion 15', precio: 899, categoria: 'Entrada/Estudiantes', icon: 'fas fa-laptop' },
        { id: 8, nombre: 'MSI Raider GE67', precio: 1899, categoria: 'Gaming serie media', icon: 'fas fa-laptop' },
    ],
    desktops: [
        { id: 20, nombre: 'PC Gaming Extreme RTX 4080', precio: 3299, categoria: 'Gaming ultra', icon: 'fas fa-desktop' },
        { id: 21, nombre: 'Workstation Ryzen 9 5950X', precio: 4599, categoria: 'Renderizado 3D', icon: 'fas fa-desktop' },
        { id: 22, nombre: 'PC Streaming 32GB RAM', precio: 2199, categoria: 'Content Creator', icon: 'fas fa-desktop' },
        { id: 23, nombre: 'iMac 27" M1 Max', precio: 3499, categoria: 'Diseño Apple', icon: 'fas fa-desktop' },
        { id: 24, nombre: 'PC Entrada Core i5', precio: 699, categoria: 'Uso general', icon: 'fas fa-desktop' },
        { id: 25, nombre: 'Servidor Dell PowerEdge', precio: 5999, categoria: 'Empresa', icon: 'fas fa-desktop' },
        { id: 26, nombre: 'PC Oficina i7 16GB', precio: 1199, categoria: 'Productividad', icon: 'fas fa-desktop' },
        { id: 27, nombre: 'Mac Studio M2 Ultra', precio: 3999, categoria: 'Profesional Apple', icon: 'fas fa-desktop' },
    ],
    perifericos: [
        { id: 40, nombre: 'Teclado Mecánico Cherry MX', precio: 199, categoria: 'Gamer', icon: 'fas fa-keyboard' },
        { id: 41, nombre: 'Ratón Logitech MX Master', precio: 99, categoria: 'Profesional', icon: 'fas fa-mouse' },
        { id: 42, nombre: 'Mousepad XXL RGB', precio: 49, categoria: 'Accesorios', icon: 'fas fa-square' },
        { id: 43, nombre: 'Teclado Inalámbrico', precio: 79, categoria: 'Oficina', icon: 'fas fa-keyboard' },
        { id: 44, nombre: 'Set Teclado + Ratón RGB', precio: 129, categoria: 'Bundle', icon: 'fas fa-keyboard' },
        { id: 45, nombre: 'Soporte para Laptop', precio: 39, categoria: 'Accesorios', icon: 'fas fa-rectangle-landscape' },
        { id: 46, nombre: 'Docking Station USB-C', precio: 159, categoria: 'Conectividad', icon: 'fas fa-plug' },
        { id: 47, nombre: 'Hub USB 3.0 7 puertos', precio: 59, categoria: 'Accesorios', icon: 'fas fa-circle' },
    ],
    componentes: [
        { id: 60, nombre: 'CPU Intel Core i9-13900K', precio: 589, categoria: 'Procesador', icon: 'fas fa-microchip' },
        { id: 61, nombre: 'GPU RTX 4090', precio: 1599, categoria: 'Tarjeta Gráfica', icon: 'fas fa-microchip' },
        { id: 62, nombre: 'RAM 64GB DDR5', precio: 399, categoria: 'Memoria', icon: 'fas fa-microchip' },
        { id: 63, nombre: 'SSD NVMe 2TB', precio: 249, categoria: 'Almacenamiento', icon: 'fas fa-microchip' },
        { id: 64, nombre: 'Motherboard ASUS ROG', precio: 349, categoria: 'Placa Base', icon: 'fas fa-microchip' },
        { id: 65, nombre: 'Fuente 1000W Gold', precio: 199, categoria: 'Alimentación', icon: 'fas fa-microchip' },
        { id: 66, nombre: 'Cooler Líquido NZXT', precio: 139, categoria: 'Refrigeración', icon: 'fas fa-microchip' },
        { id: 67, nombre: 'SSD SATA 1TB', precio: 99, categoria: 'Almacenamiento', icon: 'fas fa-microchip' },
    ],
    monitores: [
        { id: 80, nombre: 'Monitor 4K 27" 144Hz', precio: 899, categoria: 'Gaming 4K', icon: 'fas fa-monitor' },
        { id: 81, nombre: 'Monitor OLED 32" HDR', precio: 1299, categoria: 'Profesional', icon: 'fas fa-monitor' },
        { id: 82, nombre: 'Monitor Ultrawide 34"', precio: 699, categoria: 'Productividad', icon: 'fas fa-monitor' },
        { id: 83, nombre: 'Monitor 240Hz 27" Gaming', precio: 549, categoria: 'FPS Gaming', icon: 'fas fa-monitor' },
        { id: 84, nombre: 'Monitor 1080p 24"', precio: 199, categoria: 'Entrada', icon: 'fas fa-monitor' },
        { id: 85, nombre: 'Monitor portátil 15.6"', precio: 299, categoria: 'Móvil', icon: 'fas fa-monitor' },
        { id: 86, nombre: 'Monitor Curvo 27" 165Hz', precio: 399, categoria: 'Gaming', icon: 'fas fa-monitor' },
        { id: 87, nombre: 'Monitor 2K IPS 144Hz', precio: 449, categoria: 'Balanceado', icon: 'fas fa-monitor' },
    ],
    audio: [
        { id: 100, nombre: 'Audífonos Gamer 7.1 Surround', precio: 179, categoria: 'Gaming', icon: 'fas fa-headphones' },
        { id: 101, nombre: 'Audífonos Sony WH-1000XM5', precio: 349, categoria: 'Cancelación ruido', icon: 'fas fa-headphones' },
        { id: 102, nombre: 'Parlante Bluetooth JBL', precio: 129, categoria: 'Portátil', icon: 'fas fa-volume-up' },
        { id: 103, nombre: 'Micrófono Condenser USB', precio: 89, categoria: 'Streaming', icon: 'fas fa-microphone' },
        { id: 104, nombre: 'Audífonos In-Ear True Wireless', precio: 99, categoria: 'Portátil', icon: 'fas fa-earbuds' },
        { id: 105, nombre: 'Altavoces Estéreo 2.0', precio: 149, categoria: 'Escritorio', icon: 'fas fa-volume-up' },
        { id: 106, nombre: 'Micrófono gamer con brazo', precio: 79, categoria: 'Gaming', icon: 'fas fa-microphone' },
        { id: 107, nombre: 'Tarjeta de Sonido USB', precio: 119, categoria: 'Audio', icon: 'fas fa-volume-up' },
    ]
};

// ===== VARIABLES GLOBALES =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const btnCarrito = document.querySelector('.btn-carrito');
const carritoCount = document.querySelector('.carrito-count');
const modalProductos = document.getElementById('modalProductos');
const modalCarrito = document.getElementById('modalCarrito');
const modalConfirmacion = document.getElementById('modalConfirmacion');
const modalProductosContainer = document.getElementById('modalProductosContainer');
const modalTitulo = document.getElementById('modalTitulo');

let carrito = [];
let categoriaActual = '';
let productoEnConfirmacion = null;
let cantidadConfirmacion = 1;

// NOTA: carritoContainer se obtiene dinámicamente en actualizarModalCarrito()

// Cargar carrito del localStorage al iniciar
window.addEventListener('load', () => {
    console.log('=== PÁGINA CARGADA ===');
    console.log('Página cargada, intentando cargar carrito del localStorage');
    const carritoGuardado = localStorage.getItem('carrito');
    console.log('Carrito guardado en localStorage:', carritoGuardado);
    
    if (carritoGuardado) {
        try {
            carrito = JSON.parse(carritoGuardado);
            console.log('✓ Carrito cargado exitosamente:', carrito);
            actualizarContadorCarrito();
        } catch (error) {
            console.error('❌ Error al parsear carrito:', error);
            carrito = [];
        }
    } else {
        console.log('No hay carrito guardado, iniciando con array vacío');
        carrito = [];
    }
    
    console.log('Carrito inicial:', carrito);
    
    // ✅ INICIALIZAR BOTONES AGREGAR
    inicializarBotonesAgregar();
});

// ===== MENÚ HAMBURGUESA =====
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ===== CATEGORÍAS - ABRIR MODAL =====
document.querySelectorAll('.categoria-card').forEach(card => {
    card.addEventListener('click', () => {
        categoriaActual = card.dataset.categoria;
        const nombreCategoria = card.querySelector('h3').textContent;
        modalTitulo.textContent = nombreCategoria;
        mostrarProductosPorCategoria(categoriaActual);
        modalProductos.classList.add('active');
    });
});

// ===== EVENT LISTENER PARA BOTONES AGREGAR EN HTML PRINCIPAL =====
// Inicializar los event listeners cuando el DOM está listo
function inicializarBotonesAgregar() {
    const botones = document.querySelectorAll('.btn-agregar');
    console.log(`Inicializando ${botones.length} botones agregar`);
    
    botones.forEach((btn, index) => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log(`✓ Botón ${index + 1} clickeado`);
            
            // Encontrar datos del producto desde la tarjeta
            const card = this.closest('.producto-card');
            if (!card) {
                console.error('❌ No se encontró la tarjeta del producto');
                return;
            }
            
            const nombre = card.querySelector('h3').textContent;
            const precioActual = card.querySelector('.precio-actual');
            let precio = precioActual ? precioActual.textContent.replace('$', '').replace(/,/g, '').trim() : '0';
            
            // Asegurar que el precio es numérico
            precio = parseFloat(precio) || 0;
            
            // Generar un ID basado en el nombre
            const id = Math.random().toString(36).substr(2, 9);
            
            console.log('✓ Abriendo confirmación para:', { id, nombre, precio });
            console.log('Datos extraídos:', {nombre, precioTexto: precioActual?.textContent, precioNumerico: precio});
            mostrarModalConfirmacion(id, nombre, precio);
        });
    });
}

// ===== MOSTRAR PRODUCTOS EN MODAL =====
function mostrarProductosPorCategoria(categoria) {
    const productos = productosData[categoria] || [];
    
    console.log('Mostrando categoría:', categoria);
    console.log('Productos encontrados:', productos);
    
    if (productos.length === 0) {
        modalProductosContainer.innerHTML = '<p>No hay productos en esta categoría</p>';
        return;
    }

    modalProductosContainer.innerHTML = `
        <div class="productos-modal-grid">
            ${productos.map(producto => `
                <div class="producto-modal-card">
                    <i class="${producto.icon}"></i>
                    <h4>${producto.nombre}</h4>
                    <p class="codigo">${producto.categoria}</p>
                    <div class="precio">$${producto.precio.toLocaleString()}</div>
                    <button class="btn-agregar-modal" onclick="agregarAlCarrito('${producto.id}', '${producto.nombre}', '${producto.precio}')">
                        <i class="fas fa-shopping-cart"></i> Agregar
                    </button>
                </div>
            `).join('')}
        </div>
    `;
}

// ===== AGREGAR AL CARRITO =====
function agregarAlCarrito(id, nombre, precio) {
    // Convertir ID a string consistente (nombre + precio)
    id = nombre.replace(/\s+/g, '_').substring(0, 20) + '_' + Math.floor(parseFloat(precio) * 100);
    precio = parseFloat(precio);
    
    console.log('Agregando al carrito:', { id, nombre, precio });
    
    const productoExistente = carrito.find(item => item.id === id);

    if (productoExistente) {
        productoExistente.cantidad++;
        console.log('Producto existente, incrementando cantidad');
    } else {
        carrito.push({
            id: id,
            nombre: nombre,
            precio: precio,
            cantidad: 1
        });
        console.log('Nuevo producto agregado al carrito');
    }

    console.log('Carrito actualizado:', carrito);
    guardarCarrito();
    actualizarContadorCarrito();
    mostrarNotificacion(`${nombre} agregado al carrito`);
}

// ===== ACTUALIZAR CONTADOR =====
function actualizarContadorCarrito() {
    const totalProductos = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    carritoCount.textContent = totalProductos;
}

// ===== CARRITO MODAL =====
btnCarrito.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('Click en botón carrito. Carrito actual:', carrito);
    modalCarrito.classList.add('active');
    // Forzar actualización del modal
    setTimeout(() => {
        actualizarModalCarrito();
    }, 100);
});

// ===== ACTUALIZAR VISTA DEL CARRITO =====
function actualizarModalCarrito() {
    console.log('=== ACTUALIZANDO CARRITO ===');
    console.log('Carrito actual:', carrito);
    console.log('Longitud del carrito:', carrito.length);
    
    // Obtener el contenedor del carrito
    const container = document.getElementById('carritoContainer');
    
    if (!container) {
        console.error('❌ ERROR: No se encontró #carritoContainer en el DOM');
        return;
    }
    
    console.log('✓ Contenedor encontrado');
    
    // Si el carrito está vacío
    if (!carrito || carrito.length === 0) {
        console.log('📦 Carrito vacío - mostrando mensaje');
        container.innerHTML = `
            <div class="carrito-vacio">
                <i class="fas fa-shopping-cart"></i>
                <p>Tu carrito está vacío</p>
            </div>
        `;
        
        // Actualizar totales a cero
        const subtotalEl = document.getElementById('subtotal');
        const envioEl = document.getElementById('envio');
        const totalEl = document.getElementById('total');
        
        if (subtotalEl) subtotalEl.textContent = '$0.00';
        if (envioEl) envioEl.textContent = '$0.00';
        if (totalEl) totalEl.textContent = '$0.00';
        
        return;
    }
    
    // Construir HTML de los productos
    console.log('🛒 Construyendo lista de productos...');
    
    let html = '';
    carrito.forEach((item, index) => {
        console.log(`Producto ${index + 1}:`, item);
        const subtotalProducto = item.precio * item.cantidad;
        
        html += `
            <div class="carrito-item">
                <div class="item-imagen">
                    <i class="fas fa-box"></i>
                </div>
                <div class="item-detalles">
                    <h4>${item.nombre}</h4>
                    <p>$${item.precio.toLocaleString()}</p>
                </div>
                <div class="item-cantidad">
                    <button class="cantidad-btn" onclick="cambiarCantidad('${item.id}', -1)">−</button>
                    <input type="number" class="cantidad-input" value="${item.cantidad}" onchange="cambiarCantidadDirecto('${item.id}', this.value)">
                    <button class="cantidad-btn" onclick="cambiarCantidad('${item.id}', 1)">+</button>
                </div>
                <div class="item-precio">
                    <div class="item-precio-valor">$${subtotalProducto.toLocaleString()}</div>
                    <button class="btn-eliminar" onclick="eliminarDelCarrito('${item.id}')">Eliminar</button>
                </div>
            </div>
        `;
    });
    
    // Insertar HTML
    console.log('Insertando HTML en el contenedor...');
    container.innerHTML = html;
    
    console.log('✓ HTML insertado correctamente');
    
    // Actualizar resumen
    actualizarResumenCarrito();
}

// ===== CAMBIAR CANTIDAD =====
function cambiarCantidad(id, cambio) {
    // id es un string, no convertir a número
    const producto = carrito.find(item => item.id === id);
    if (producto) {
        producto.cantidad += cambio;
        if (producto.cantidad <= 0) {
            eliminarDelCarrito(id);
        } else {
            guardarCarrito();
            actualizarContadorCarrito();
            actualizarModalCarrito();
        }
    } else {
        console.error('❌ No se encontró el producto con ID:', id);
    }
}

function cambiarCantidadDirecto(id, nuevaCantidad) {
    const cantidad = parseInt(nuevaCantidad);
    if (cantidad > 0) {
        const producto = carrito.find(item => item.id === id);
        if (producto) {
            producto.cantidad = cantidad;
            guardarCarrito();
            actualizarContadorCarrito();
            actualizarModalCarrito();
        } else {
            console.error('❌ No se encontró el producto con ID:', id);
        }
    }
}

// ===== ELIMINAR DEL CARRITO =====
function eliminarDelCarrito(id) {
    // id es un string, buscar directamente sin conversión
    const index = carrito.findIndex(item => item.id === id);
    if (index > -1) {
        const nombreProducto = carrito[index].nombre;
        carrito.splice(index, 1);
        guardarCarrito();
        actualizarContadorCarrito();
        actualizarModalCarrito();
        mostrarNotificacion(`${nombreProducto} eliminado del carrito`, 'warning');
    } else {
        console.error('❌ No se encontró el producto con ID:', id);
    }
}

// ===== ACTUALIZAR RESUMEN =====
function actualizarResumenCarrito() {
    console.log('Actualizando resumen del carrito...');
    
    const subtotalEl = document.getElementById('subtotal');
    const envioEl = document.getElementById('envio');
    const totalEl = document.getElementById('total');
    
    if (!subtotalEl || !envioEl || !totalEl) {
        console.error('❌ ERROR: No se encontraron elementos de resumen en el DOM');
        return;
    }
    
    // Calcular subtotal
    const subtotal = carrito.reduce((sum, item) => {
        const itemTotal = item.precio * item.cantidad;
        console.log(`${item.nombre}: $${item.precio} x ${item.cantidad} = $${itemTotal}`);
        return sum + itemTotal;
    }, 0);
    
    console.log('Subtotal calculado:', subtotal);
    
    // Calcular envío
    const envio = subtotal > 500 ? 0 : 15;
    const total = subtotal + envio;
    
    console.log('Envío:', envio, 'Total:', total);
    
    // Actualizar elementos
    subtotalEl.textContent = `$${subtotal.toLocaleString('es-ES', { minimumFractionDigits: 2 })}`;
    envioEl.textContent = envio === 0 ? 'Gratis' : `$${envio.toFixed(2)}`;
    totalEl.textContent = `$${total.toLocaleString('es-ES', { minimumFractionDigits: 2 })}`;
    
    console.log('✓ Resumen actualizado correctamente');
}

// ===== GUARDAR CARRITO EN LOCALSTORAGE =====
function guardarCarrito() {
    try {
        const carritoJSON = JSON.stringify(carrito);
        localStorage.setItem('carrito', carritoJSON);
        console.log('✓ Carrito guardado en localStorage:', carrito);
    } catch (error) {
        console.error('❌ Error al guardar carrito:', error);
    }
}

// ===== CERRAR MODALES =====
document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', function() {
        this.closest('.modal').classList.remove('active');
    });
});

// Cerrar modal al hacer clic fuera
window.addEventListener('click', (e) => {
    if (e.target === modalProductos) {
        modalProductos.classList.remove('active');
    }
    if (e.target === modalCarrito) {
        modalCarrito.classList.remove('active');
    }
    if (e.target === modalConfirmacion) {
        cerrarModalConfirmacion();
    }
});

// ===== FUNCIÓN NOTIFICACIONES =====
function mostrarNotificacion(texto, tipo = 'info') {
    const notificacion = document.createElement('div');
    notificacion.className = `notificacion notificacion-${tipo}`;
    notificacion.textContent = texto;
    
    const colorMap = {
        success: '#4caf50',
        error: '#f44336',
        warning: '#ff9800',
        info: '#0066ff'
    };

    notificacion.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        background: ${colorMap[tipo]};
        color: white;
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease, slideOut 0.3s ease 2.7s;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    `;

    document.body.appendChild(notificacion);
    setTimeout(() => notificacion.remove(), 3000);
}

// ===== SCROLL EFFECTS =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// ===== ANIMACIÓN DE ELEMENTOS AL SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Agregar estilos para la animación fadeInUp
const fadeInUpStyle = document.createElement('style');
fadeInUpStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(fadeInUpStyle);

// Observar elementos
document.querySelectorAll('.categoria-card, .producto-card, .promo-card, .info-item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ===== CONTADOR DE CARRITO PERSISTENTE =====
window.addEventListener('load', () => {
    const carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado) {
        contador = parseInt(carritoGuardado);
        carritoCount.textContent = contador;
    }
});

window.addEventListener('beforeunload', () => {
    localStorage.setItem('carrito', contador);
});

// ===== EFECTOS ADICIONALES =====

// Efecto de luz en el hero
const hero = document.querySelector('.hero');
hero.addEventListener('mousemove', (e) => {
    const x = e.clientX - hero.getBoundingClientRect().left;
    const y = e.clientY - hero.getBoundingClientRect().top;
    
    hero.style.backgroundPosition = `${x}px ${y}px`;
});

// Animación de aparición del logo al cargar
window.addEventListener('load', () => {
    const logo = document.querySelector('.nav-logo');
    logo.style.animation = 'bounceIn 0.6s ease';
});

// Agregar estilos para bounceIn
const bounceInStyle = document.createElement('style');
bounceInStyle.textContent = `
    @keyframes bounceIn {
        0% {
            opacity: 0;
            transform: scale(0.8);
        }
        50% {
            opacity: 1;
            transform: scale(1.05);
        }
        100% {
            opacity: 1;
            transform: scale(1);
        }
    }
`;
document.head.appendChild(bounceInStyle);

// ===== SMOOTH SCROLL PARA NAVEGACIÓN =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== EFECTO PARALLAX EN HERO =====
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
    }
});

function updateParallax() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-image');
    
    parallaxElements.forEach(element => {
        element.style.transform = `translateY(${scrolled * 0.5}px)`;
    });
    
    ticking = false;
}

// ===== INICIALIZAR TOOLTIPS =====
document.querySelectorAll('[title]').forEach(element => {
    element.addEventListener('mouseenter', function() {
        const tooltip = document.createElement('div');
        tooltip.textContent = this.title;
        tooltip.style.cssText = `
            position: absolute;
            background: #333;
            color: white;
            padding: 5px 10px;
            border-radius: 5px;
            font-size: 0.8rem;
            white-space: nowrap;
            z-index: 1001;
        `;
        this.title = '';
        this.appendChild(tooltip);
    });
    
    element.addEventListener('mouseleave', function() {
        const tooltip = this.querySelector('div');
        if (tooltip) {
            this.title = tooltip.textContent;
            tooltip.remove();
        }
    });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== MODAL DE CONFIRMACIÓN DE COMPRA =====
function mostrarModalConfirmacion(id, nombre, precio) {
    // id es un string (nombre + precio), no convertir
    precio = parseFloat(precio);
    
    console.log('Abriendo modal de confirmación para:', { id, nombre, precio });
    
    productoEnConfirmacion = { id, nombre, precio };
    cantidadConfirmacion = 1;
    
    const container = document.getElementById('confirmacionContainer');
    if (!container) {
        console.error('❌ ERROR: No se encontró #confirmacionContainer');
        return;
    }
    
    const precioTotal = precio * cantidadConfirmacion;
    
    container.innerHTML = `
        <div class="confirmacion-contenido">
            <div class="confirmacion-producto">
                <div class="confirmacion-imagen">
                    <i class="fas fa-box"></i>
                </div>
                <div class="confirmacion-detalles">
                    <h3>${nombre}</h3>
                    <p><strong>ID:</strong> ${id}</p>
                    <div class="confirmacion-precio">$${precio.toLocaleString('es-AR', {minimumFractionDigits: 2})}</div>
                </div>
            </div>
            
            <div class="confirmacion-cantidad">
                <label for="cantidadInput">Cantidad:</label>
                <div class="cantidad-selector">
                    <button type="button" onclick="decrementarCantidadConfirmacion()">−</button>
                    <input type="number" id="cantidadInput" value="1" min="1" onchange="actualizarCantidadConfirmacion(this.value)">
                    <button type="button" onclick="incrementarCantidadConfirmacion()">+</button>
                </div>
            </div>
            
            <div class="confirmacion-total">
                Total: $<span id="totalConfirmacion">${precioTotal.toLocaleString('es-AR', {minimumFractionDigits: 2})}</span>
            </div>
        </div>
    `;
    
    // Configurar botón de confirmación
    const btnConfirmar = document.getElementById('btnConfirmarCompra');
    btnConfirmar.onclick = confirmarCompra;
    
    // Abrir modal
    modalConfirmacion.classList.add('active');
    console.log('✓ Modal de confirmación abierto');
}

function incrementarCantidadConfirmacion() {
    cantidadConfirmacion++;
    actualizarCantidadConfirmacion(cantidadConfirmacion);
}

function decrementarCantidadConfirmacion() {
    if (cantidadConfirmacion > 1) {
        cantidadConfirmacion--;
        actualizarCantidadConfirmacion(cantidadConfirmacion);
    }
}

function actualizarCantidadConfirmacion(cantidad) {
    cantidadConfirmacion = parseInt(cantidad) || 1;
    if (cantidadConfirmacion < 1) cantidadConfirmacion = 1;
    
    const cantidadInput = document.getElementById('cantidadInput');
    if (cantidadInput) {
        cantidadInput.value = cantidadConfirmacion;
    }
    
    // Actualizar total
    if (productoEnConfirmacion) {
        const total = productoEnConfirmacion.precio * cantidadConfirmacion;
        const totalSpan = document.getElementById('totalConfirmacion');
        if (totalSpan) {
            totalSpan.textContent = total.toLocaleString('es-AR', {minimumFractionDigits: 2});
        }
    }
}

function confirmarCompra() {
    if (!productoEnConfirmacion) {
        console.error('❌ No hay producto en confirmación');
        return;
    }
    
    console.log('Confirmando compra:', productoEnConfirmacion, 'Cantidad:', cantidadConfirmacion);
    
    // Buscar producto por ID (string)
    const productoExistente = carrito.find(item => item.id === productoEnConfirmacion.id);
    
    if (productoExistente) {
        productoExistente.cantidad += cantidadConfirmacion;
        console.log('Producto existente, agregando cantidad');
    } else {
        carrito.push({
            id: productoEnConfirmacion.id,
            nombre: productoEnConfirmacion.nombre,
            precio: productoEnConfirmacion.precio,
            cantidad: cantidadConfirmacion
        });
        console.log('Nuevo producto agregado');
    }
    
    console.log('✓ Carrito actualizado:', carrito);
    guardarCarrito();
    actualizarContadorCarrito();
    mostrarNotificacion(`${cantidadConfirmacion} x ${productoEnConfirmacion.nombre} agregado al carrito`);
    
    // Cerrar modal de confirmación
    cerrarModalConfirmacion();
    
    // Mostrar carrito automáticamente
    setTimeout(() => {
        modalCarrito.classList.add('active');
        actualizarModalCarrito();
    }, 500);
}

function cerrarModalConfirmacion() {
    modalConfirmacion.classList.remove('active');
    productoEnConfirmacion = null;
    cantidadConfirmacion = 1;
    console.log('✓ Modal de confirmación cerrado');
}

// ===== FUNCIÓN GLOBAL PARA LLAMAR DESDE ONCLICK =====
function abrirModalProducto(btn) {
    console.log('=== LLAMADA DESDE ONCLICK ===');
    
    if (!btn) {
        console.error('❌ No se recibió el elemento botón');
        return;
    }
    
    // Encontrar datos del producto
    const card = btn.closest('.producto-card');
    if (!card) {
        console.error('❌ No se encontró la tarjeta del producto');
        return;
    }
    
    const nombre = card.querySelector('h3')?.textContent || 'Producto sin nombre';
    const precioActual = card.querySelector('.precio-actual');
    let precio = 0;
    
    if (precioActual) {
        const precioTexto = precioActual.textContent.replace('$', '').replace(/,/g, '').trim();
        precio = parseFloat(precioTexto) || 0;
    }
    
    // Usar nombre + precio como ID único (consistente para el mismo producto)
    const id = nombre.replace(/\s+/g, '_').substring(0, 20) + '_' + Math.floor(precio * 100);
    
    console.log('✓ Datos extraídos:', { id, nombre, precio });
    mostrarModalConfirmacion(id, nombre, precio);
}

console.log('✅ TechStore cargada correctamente');
console.log('✓ Función abrirModalProducto disponible');
console.log('Productos disponibles:', Object.keys(productosData));
console.log('Total de productos:', Object.values(productosData).reduce((sum, arr) => sum + arr.length, 0));
