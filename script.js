let hotelActual = "";
let currentWizardStep = 1;
let hotelDetalleActual = null;

// Base de datos de hoteles con información completa
const hotelesData = [
    {
        id: 1,
        nombre: "Hotel Colonial del Puerto",
        destino: "Colonia",
        imagen: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80",
        galeria: [
            "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80"
        ],
        rating: 7.8,
        estrellas: "★★★★",
        distancia: "A 2,5 km del centro",
        ubicacion: "Colonia del Sacramento",
        descripcion: "Ubicado en el corazón del casco histórico de Colonia del Sacramento, este encantador hotel colonial ofrece una experiencia única combinando la elegancia de la arquitectura tradicional con todas las comodidades modernas. Disfruta de vistas al Río de la Plata y pasea por las calles empedradas del Barrio Histórico.",
        amenities: ["❄️ Aire", "🍽️ Restaurant", "📶 WiFi"],
        servicios: [
            { icono: "❄️", nombre: "Aire acondicionado" },
            { icono: "🍽️", nombre: "Restaurant" },
            { icono: "📶", nombre: "WiFi gratis" },
            { icono: "🅿️", nombre: "Estacionamiento" },
            { icono: "☕", nombre: "Desayuno incluido" },
            { icono: "🛎️", nombre: "Recepción 24hs" }
        ],
        noches: 3,
        personas: 2,
        precioOriginal: 170,
        precioFinal: 150,
        descuento: 12,
        fechaRef: "23 abr 2026"
    },
    {
        id: 2,
        nombre: "Argentino Hotel de Piriápolis",
        destino: "Piriapolis",
        imagen: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
        galeria: [
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80"
        ],
        rating: 8.5,
        estrellas: "★★★★★",
        distancia: "A 0,8 km del centro",
        ubicacion: "Piriápolis",
        descripcion: "El icónico Argentino Hotel es un símbolo de Piriápolis. Este majestuoso edificio histórico combina la grandeza de principios del siglo XX con servicios de primer nivel. Con su imponente arquitectura frente al mar y su famosa piscina, ofrece una experiencia inolvidable para toda la familia.",
        amenities: ["❄️ Aire", "🏊 Piscina", "📶 WiFi"],
        servicios: [
            { icono: "❄️", nombre: "Aire acondicionado" },
            { icono: "🏊", nombre: "Piscina climatizada" },
            { icono: "📶", nombre: "WiFi gratis" },
            { icono: "🍽️", nombre: "Restaurant" },
            { icono: "🏖️", nombre: "Acceso a playa" },
            { icono: "💆", nombre: "Spa" },
            { icono: "🎾", nombre: "Canchas deportivas" },
            { icono: "🛎️", nombre: "Recepción 24hs" }
        ],
        noches: 4,
        personas: 2,
        precioOriginal: 130,
        precioFinal: 110,
        descuento: 15,
        fechaRef: "20 mar 2026"
    },
    {
        id: 3,
        nombre: "Posada del Bosque",
        destino: "La Floresta",
        imagen: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
        galeria: [
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80"
        ],
        rating: 7.3,
        estrellas: "★★★☆",
        distancia: "A 1,2 km del centro",
        ubicacion: "La Floresta",
        descripcion: "Una acogedora posada rodeada de naturaleza en La Floresta. Ideal para desconectar del estrés diario y disfrutar de la tranquilidad del bosque. Perfecta para parejas y familias que buscan un ambiente relajado cerca de hermosas playas.",
        amenities: ["🍳 Desayuno", "🚗 Parking", "📶 WiFi"],
        servicios: [
            { icono: "🍳", nombre: "Desayuno incluido" },
            { icono: "🚗", nombre: "Estacionamiento" },
            { icono: "📶", nombre: "WiFi gratis" },
            { icono: "🌳", nombre: "Jardín" },
            { icono: "🚴", nombre: "Bicicletas" }
        ],
        noches: 2,
        personas: 2,
        precioOriginal: 115,
        precioFinal: 95,
        descuento: 17,
        fechaRef: "10 abr 2026"
    },
    {
        id: 4,
        nombre: "Hotel Costa Azul",
        destino: "Atlantida",
        imagen: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
        galeria: [
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80"
        ],
        rating: 8.1,
        estrellas: "★★★★",
        distancia: "A 0,5 km de la playa",
        ubicacion: "Atlántida",
        descripcion: "Hotel moderno ubicado a pasos de las mejores playas de Atlántida. Con habitaciones confortables y vistas al mar, es el lugar perfecto para unas vacaciones de playa. Disfruta de nuestro restaurant con cocina local e internacional.",
        amenities: ["🏖️ Playa", "🍽️ Restaurant", "📶 WiFi"],
        servicios: [
            { icono: "🏖️", nombre: "Cerca de la playa" },
            { icono: "🍽️", nombre: "Restaurant" },
            { icono: "📶", nombre: "WiFi gratis" },
            { icono: "❄️", nombre: "Aire acondicionado" },
            { icono: "🅿️", nombre: "Estacionamiento" },
            { icono: "🛎️", nombre: "Recepción 24hs" }
        ],
        noches: 3,
        personas: 2,
        precioOriginal: 145,
        precioFinal: 125,
        descuento: 14,
        fechaRef: "15 mar 2026"
    },
    {
        id: 5,
        nombre: "Posada Cuchilla Alta",
        destino: "Cuchilla alta",
        imagen: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
        galeria: [
            "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80"
        ],
        rating: 7.5,
        estrellas: "★★★",
        distancia: "A 1 km del centro",
        ubicacion: "Cuchilla Alta",
        descripcion: "Posada familiar en Cuchilla Alta, ideal para quienes buscan tranquilidad y contacto con la naturaleza. Ambiente cálido y atención personalizada en un entorno único de la costa uruguaya.",
        amenities: ["🍳 Desayuno", "🚗 Parking", "📶 WiFi"],
        servicios: [
            { icono: "🍳", nombre: "Desayuno casero" },
            { icono: "🚗", nombre: "Estacionamiento" },
            { icono: "📶", nombre: "WiFi gratis" },
            { icono: "🌅", nombre: "Vista al mar" }
        ],
        noches: 2,
        personas: 2,
        precioOriginal: 100,
        precioFinal: 85,
        descuento: 15,
        fechaRef: "5 abr 2026"
    },
    {
        id: 6,
        nombre: "Hotel Esplendor Montevideo",
        destino: "Montevideo",
        imagen: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80",
        galeria: [
            "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80"
        ],
        rating: 9.0,
        estrellas: "★★★★★",
        distancia: "Centro de la ciudad",
        ubicacion: "Montevideo",
        descripcion: "Hotel de lujo en el corazón de Montevideo. Experimenta la sofisticación y el confort en nuestras elegantes habitaciones. Ubicación privilegiada cerca de los principales atractivos turísticos, teatros, restaurantes y la emblemática rambla montevideana.",
        amenities: ["❄️ Aire", "🏋️ Gym", "🍽️ Restaurant", "📶 WiFi"],
        servicios: [
            { icono: "❄️", nombre: "Aire acondicionado" },
            { icono: "🏋️", nombre: "Gimnasio" },
            { icono: "🍽️", nombre: "Restaurant gourmet" },
            { icono: "📶", nombre: "WiFi gratis" },
            { icono: "🛎️", nombre: "Concierge 24hs" },
            { icono: "🧳", nombre: "Servicio a la habitación" },
            { icono: "🅿️", nombre: "Valet parking" },
            { icono: "💼", nombre: "Business center" }
        ],
        noches: 2,
        personas: 2,
        precioOriginal: 200,
        precioFinal: 175,
        descuento: 12,
        fechaRef: "1 mar 2026"
    }
];

// ========== FUNCIONES DE FICHA DETALLADA DEL HOTEL ==========

function abrirDetalleHotel(hotelId) {
    const hotel = hotelesData.find(h => h.id === hotelId);
    if (!hotel) return;
    
    hotelDetalleActual = hotel;
    
    // Actualizar imagen principal y galería
    document.getElementById('detalleImgPrincipal').src = hotel.galeria[0];
    document.getElementById('detalleDescuento').textContent = `-${hotel.descuento}%`;
    
    // Generar thumbnails
    const galeriaContainer = document.getElementById('detalleGaleria');
    galeriaContainer.innerHTML = hotel.galeria.map((img, index) => 
        `<img src="${img}" alt="Foto ${index + 1}" onclick="cambiarImagenPrincipal('${img}', this)" class="${index === 0 ? 'active' : ''}">`
    ).join('');
    
    // Información del hotel
    document.getElementById('detalleNombre').textContent = hotel.nombre;
    document.getElementById('detalleUbicacion').innerHTML = `
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
        <span>${hotel.distancia} • ${hotel.ubicacion}</span>
    `;
    document.getElementById('detalleRating').textContent = hotel.rating;
    document.getElementById('detalleEstrellas').textContent = hotel.estrellas;
    document.getElementById('detalleDescripcion').textContent = hotel.descripcion;
    
    // Servicios
    const serviciosContainer = document.getElementById('detalleServicios');
    serviciosContainer.innerHTML = hotel.servicios.map(s => 
        `<div class="detalle-servicio">
            <span class="detalle-servicio-icon">${s.icono}</span>
            <span>${s.nombre}</span>
        </div>`
    ).join('');
    
    // Precios
    const precioLabel = `${hotel.noches} noches, ${hotel.personas} personas`;
    document.getElementById('detallePrecioLabel').textContent = precioLabel;
    document.getElementById('detallePrecioOld').textContent = `$${hotel.precioOriginal}`;
    document.getElementById('detallePrecioFinal').textContent = `$${hotel.precioFinal}`;
    
    // Precios mobile
    document.getElementById('detallePrecioLabelMobile').textContent = precioLabel;
    document.getElementById('detallePrecioOldMobile').textContent = `$${hotel.precioOriginal}`;
    document.getElementById('detallePrecioFinalMobile').textContent = `$${hotel.precioFinal}`;
    
    // Pre-llenar fechas del formulario si están disponibles
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const pasajeros = document.getElementById('main-guests').value;
    
    if (checkin) document.getElementById('detalleCheckinInput').value = checkin;
    if (checkout) document.getElementById('detalleCheckoutInput').value = checkout;
    if (pasajeros) document.getElementById('detallePasajerosInput').value = pasajeros;
    
    // Inicializar flatpickr en los inputs de fecha del formulario
    if (typeof flatpickr !== 'undefined') {
        flatpickr('#detalleCheckinInput', {
            dateFormat: 'd/m/Y',
            minDate: 'today',
            locale: 'es'
        });
        flatpickr('#detalleCheckoutInput', {
            dateFormat: 'd/m/Y',
            minDate: 'today',
            locale: 'es'
        });
    }
    
    // Mostrar modal
    document.getElementById('detalleHotelModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function cerrarDetalleHotel() {
    document.getElementById('detalleHotelModal').style.display = 'none';
    document.body.style.overflow = '';
    hotelDetalleActual = null;
}

function cerrarDetalleHotelBackdrop(event) {
    // Solo cerrar si se hizo click directamente en el modal (backdrop)
    if (event.target === event.currentTarget) {
        cerrarDetalleHotel();
    }
}

function cambiarImagenPrincipal(src, thumb) {
    document.getElementById('detalleImgPrincipal').src = src;
    
    // Actualizar clase active en thumbnails
    const thumbs = document.querySelectorAll('.detalle-galeria-thumbs img');
    thumbs.forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
}

function enviarConsultaHotel(event) {
    event.preventDefault();
    
    if (!hotelDetalleActual) return;
    
    const nombre = document.getElementById('detalleNombreInput').value;
    const email = document.getElementById('detalleEmailInput').value;
    const telefono = document.getElementById('detalleTelefonoInput').value;
    const checkin = document.getElementById('detalleCheckinInput').value;
    const checkout = document.getElementById('detalleCheckoutInput').value;
    const pasajeros = document.getElementById('detallePasajerosInput').value;
    const mensaje = document.getElementById('detalleMensajeInput').value;
    
    const texto = `🏨 *Consulta de Reserva*
    
*Hotel:* ${hotelDetalleActual.nombre}
*Ubicación:* ${hotelDetalleActual.ubicacion}

👤 *Datos del cliente:*
• Nombre: ${nombre}
• Email: ${email}
• Teléfono: ${telefono}

📅 *Fechas:*
• Check-in: ${checkin || 'A definir'}
• Check-out: ${checkout || 'A definir'}
• Pasajeros: ${pasajeros} persona(s)

💰 *Precio referencia:* $${hotelDetalleActual.precioFinal} (${hotelDetalleActual.noches} noches)

${mensaje ? `💬 *Mensaje:* ${mensaje}` : ''}`;

    const url = `https://api.whatsapp.com/send?phone=5491151238287&text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank');
    
    cerrarDetalleHotel();
}

// Función para abrir ficha desde las tarjetas de la página
function abrirFichaDesdeCard(nombreHotel) {
    const hotel = hotelesData.find(h => h.nombre === nombreHotel);
    if (hotel) {
        abrirDetalleHotel(hotel.id);
    }
}

// Función para buscar hoteles
function buscarHoteles() {
    const destinoSeleccionado = document.getElementById('main-destiny').value;
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    
    // Filtrar hoteles por destino
    let hotelesFiltrados = hotelesData;
    
    if (destinoSeleccionado && destinoSeleccionado !== 'Destino') {
        hotelesFiltrados = hotelesData.filter(h => 
            h.destino.toLowerCase() === destinoSeleccionado.toLowerCase()
        );
    }
    
    // Actualizar título
    const tituloDestino = document.getElementById('fichaDestino');
    if (destinoSeleccionado && destinoSeleccionado !== 'Destino') {
        tituloDestino.textContent = `Hoteles en ${destinoSeleccionado}`;
    } else {
        tituloDestino.textContent = 'Todos los hoteles disponibles';
    }
    
    // Generar HTML de las fichas
    const grid = document.getElementById('fichaHotelGrid');
    
    if (hotelesFiltrados.length === 0) {
        grid.innerHTML = `
            <div class="ficha-no-results">
                <h3>No encontramos hoteles en ${destinoSeleccionado}</h3>
                <p>Probá buscando en otro destino o mirá todas las opciones disponibles</p>
                <button class="ficha-btn-ver-todos" onclick="mostrarTodosHoteles()">Ver todos los hoteles</button>
            </div>
        `;
    } else {
        grid.innerHTML = hotelesFiltrados.map(hotel => generarFichaHotel(hotel, checkin, checkout)).join('');
    }
    
    // Mostrar modal
    document.getElementById('fichaHotelModal').style.display = 'flex';
}

function generarFichaHotel(hotel, checkin, checkout) {
    const amenitiesHtml = hotel.amenities.map(a => `<span class="ficha-amenity">${a}</span>`).join('');
    
    return `
        <div class="ficha-hotel-card">
            <div class="ficha-hotel-img">
                <img src="${hotel.imagen}" alt="${hotel.nombre}" loading="lazy">
                <span class="ficha-hotel-discount">-${hotel.descuento}%</span>
            </div>
            <div class="ficha-hotel-info">
                <h3 class="ficha-hotel-name">${hotel.nombre}</h3>
                <div class="ficha-hotel-location">
                    <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                    <span>${hotel.distancia} • ${hotel.ubicacion}</span>
                </div>
                <div class="ficha-hotel-rating">
                    <span class="ficha-rating-badge">${hotel.rating}</span>
                    <span class="ficha-rating-stars">${hotel.estrellas}</span>
                </div>
                <div class="ficha-hotel-amenities">
                    ${amenitiesHtml}
                </div>
                <div class="ficha-hotel-price">
                    <div class="ficha-price-info">
                        <span class="ficha-price-label">${hotel.noches} noches, ${hotel.personas} personas</span>
                        <span class="ficha-price-value">$${hotel.precioFinal}<span class="ficha-price-old">$${hotel.precioOriginal}</span></span>
                    </div>
                    <button class="ficha-btn-reservar" onclick="seleccionarHotel('${hotel.nombre}')">
                        Reservar
                    </button>
                </div>
            </div>
        </div>
    `;
}

function seleccionarHotel(nombreHotel) {
    cerrarFichaHotel();
    // Abrir ficha detallada del hotel
    const hotel = hotelesData.find(h => h.nombre === nombreHotel);
    if (hotel) {
        abrirDetalleHotel(hotel.id);
    }
}

function cerrarFichaHotel() {
    document.getElementById('fichaHotelModal').style.display = 'none';
}

function cerrarFichaHotelBackdrop(event) {
    if (event.target === event.currentTarget) {
        cerrarFichaHotel();
    }
}

function mostrarTodosHoteles() {
    document.getElementById('main-destiny').value = 'Destino';
    // Actualizar también el texto visible del select
    const trigger = document.querySelector('#custom-destiny .custom-select__value');
    if (trigger) trigger.textContent = 'Cualquier destino';
    buscarHoteles();
}

function abrirFormulario(nombreHotel) {
    hotelActual = nombreHotel;
    currentWizardStep = 1;
    
    // Actualizar nombre del hotel
    document.getElementById('hotelSeleccionado').innerText = nombreHotel;
    
    // Actualizar datos del wizard - Paso 1
    const checkin = document.getElementById('checkin').value || 'Sin definir';
    const checkout = document.getElementById('checkout').value || 'Sin definir';
    const guestsValue = document.getElementById('main-guests')?.value || '2';
    const pasajerosText = guestsValue + (guestsValue === '1' ? ' persona' : ' personas');
    
    // Paso 1: Tarjetas de detalles
    const wizardCheckin = document.getElementById('wizardCheckin');
    const wizardCheckout = document.getElementById('wizardCheckout');
    const wizardPasajeros = document.getElementById('wizardPasajeros');
    
    if (wizardCheckin) wizardCheckin.innerText = checkin;
    if (wizardCheckout) wizardCheckout.innerText = checkout;
    if (wizardPasajeros) wizardPasajeros.innerText = pasajerosText;
    
    // Resetear wizard al paso 1
    updateWizardStep(1);
    
    document.getElementById('modalReserva').style.display = 'flex';
}  

function cerrarFormulario() {
    document.getElementById('modalReserva').style.display = 'none';
    currentWizardStep = 1;
    updateWizardStep(1);
}

function cerrarFormularioBackdrop(event) {
    if (event.target === event.currentTarget) {
        cerrarFormulario();
    }
}

// Navegación del Wizard
function wizardNext() {
    if (currentWizardStep === 2) {
        // Validar formulario antes de continuar
        const form = document.getElementById('contactForm');
        const nombre = document.getElementById('nombre').value.trim();
        const apellido = document.getElementById('apellido').value.trim();
        const email = document.getElementById('email').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        
        if (!nombre || !apellido || !email || !telefono) {
            // Marcar campos vacíos
            if (!nombre) document.getElementById('nombre').focus();
            else if (!apellido) document.getElementById('apellido').focus();
            else if (!email) document.getElementById('email').focus();
            else if (!telefono) document.getElementById('telefono').focus();
            return;
        }
        
        // Actualizar resumen final (Paso 3)
        updateSummary();
    }
    
    if (currentWizardStep < 3) {
        currentWizardStep++;
        updateWizardStep(currentWizardStep);
    }
}

function wizardPrev() {
    if (currentWizardStep > 1) {
        currentWizardStep--;
        updateWizardStep(currentWizardStep);
    }
}

function updateWizardStep(step) {
    // Actualizar indicadores de pasos
    const steps = document.querySelectorAll('.wizard-step');
    const lines = document.querySelectorAll('.step-line');
    
    steps.forEach((s, index) => {
        const stepNum = index + 1;
        s.classList.remove('active', 'completed');
        
        if (stepNum < step) {
            s.classList.add('completed');
        } else if (stepNum === step) {
            s.classList.add('active');
        }
    });
    
    lines.forEach((line, index) => {
        if (index < step - 1) {
            line.classList.add('active');
        } else {
            line.classList.remove('active');
        }
    });
    
    // Mostrar panel correspondiente
    const panels = document.querySelectorAll('.wizard-panel');
    panels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.dataset.panel == step) {
            panel.classList.add('active');
        }
    });
}

function updateSummary() {
    const checkin = document.getElementById('checkin').value || 'Sin definir';
    const checkout = document.getElementById('checkout').value || 'Sin definir';
    const guestsValue = document.getElementById('main-guests')?.value || '2';
    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    
    document.getElementById('summaryHotel').innerText = hotelActual;
    document.getElementById('summaryFechas').innerText = checkin + ' → ' + checkout;
    document.getElementById('summaryPasajeros').innerText = guestsValue + (guestsValue === '1' ? ' persona' : ' personas');
    document.getElementById('summaryNombre').innerText = nombre + ' ' + apellido;
    document.getElementById('summaryEmail').innerText = email;
    document.getElementById('summaryTelefono').innerText = telefono;
}

// Persistencia local eliminada (opción de recordar datos eliminada por petición del usuario)






// Formatea fecha para mostrar en mensajes (ahora ya viene en DD/MM/YYYY)
function formatDate(dateStr) {
    if (!dateStr) return '';
    return dateStr; // Ya viene formateado por Flatpickr
}

function enviarAWa() {
    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;
    const tel = document.getElementById('telefono').value;
    
    // Captura las fechas de la barra de búsqueda
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const personas = document.getElementById('main-guests').value;

    if(!nombre || !tel || !checkin || !checkout) {
        alert("⚠️ Por favor completa tus datos y las fechas de entrada/salida.");
        return;
    }

    const miNumero = "5491151238287"; // CAMBIA ESTO POR TU NÚMERO (sin + ni espacios)

    const mensaje = `*NUEVA RESERVA WEB* 🏨
-------------------------------
📍 *Hotel:* ${hotelActual}
📅 *Check-in:* ${formatDate(checkin)}
📅 *Check-out:* ${formatDate(checkout)}
👥 *Pasajeros:* ${personas}

*CLIENTE:*
👤 *Nombre:* ${nombre} ${apellido}
📱 *WhatsApp:* ${tel}`;

    // Sanitizar números (quitar espacios, +, paréntesis, guiones)
    const onlyDigits = (s) => (s || '').toString().replace(/\D/g, '');
    const negocio = onlyDigits(miNumero);
    const cliente = onlyDigits(tel);

    let destino = negocio;
    if (!negocio || negocio === '5491100000000' || negocio.length < 8) {
        // Si no configuraste el número del negocio (placeholder) o es demasiado corto, intentar usar el número del cliente
        if (cliente && cliente.length >= 8) {
            destino = cliente;
            console.warn('miNumero no está configurado. Enviando al número del cliente:', cliente);
            alert('⚠️ Aviso: el número del negocio no está configurado en el código; se enviará la reserva al número que ingresaste.');
        } else {
            alert('⚠️ No está configurado el número del negocio y el número del cliente no es válido. Revisa los datos.');
            return;
        }
    }

    const url = `https://api.whatsapp.com/send?phone=${destino}&text=${encodeURIComponent(mensaje)}`;
    console.log('WhatsApp URL:', url);



    window.open(url, '_blank');
    cerrarFormulario();
}

// -------- Función para enviar consulta por WhatsApp --------
function enviarConsulta(event) {
    event.preventDefault();
    
    const nombre = document.getElementById('consultaNombre').value.trim();
    const email = document.getElementById('consultaEmail').value.trim();
    const telefono = document.getElementById('consultaTelefono').value.trim();
    const tema = document.getElementById('consultaTema').value;
    const mensaje = document.getElementById('consultaMensaje').value.trim();
    
    // Validación
    if (!nombre || !email || !telefono || !tema || !mensaje) {
        alert('Por favor, completá todos los campos.');
        return;
    }
    
    // Mapear temas
    const temas = {
        'reserva': 'Consulta sobre reserva',
        'pago': 'Formas de pago',
        'cancelacion': 'Cancelación o cambios',
        'promociones': 'Promociones',
        'otro': 'Otro'
    };
    
    const temaTexto = temas[tema] || tema;
    
    // Construir mensaje
    const textoWhatsApp = `📩 *NUEVA CONSULTA*

👤 *Nombre:* ${nombre}
📧 *Email:* ${email}
📱 *WhatsApp:* ${telefono}

📋 *Tema:* ${temaTexto}

💬 *Mensaje:*
${mensaje}`;
    
    const miNumero = '5491151238287';
    const url = `https://api.whatsapp.com/send?phone=${miNumero}&text=${encodeURIComponent(textoWhatsApp)}`;
    
    window.open(url, '_blank');
    
    // Limpiar formulario
    document.getElementById('consultaForm').reset();
    
    // Mostrar mensaje de éxito
    alert('¡Gracias! Tu consulta será enviada por WhatsApp.');
}

// -------- Custom select component for destinations --------
document.addEventListener('DOMContentLoaded', function() {
    const custom = document.getElementById('custom-destiny');
    if (!custom) return;
    const trigger = custom.querySelector('.custom-select__trigger');
    const optionsList = custom.querySelector('.custom-select__options');
    const options = Array.from(custom.querySelectorAll('.custom-select__option'));
    const valueEl = custom.querySelector('.custom-select__value');
    const hidden = document.getElementById('main-destiny');

    // Initialize
    optionsList.style.display = 'none';
    custom.classList.remove('open');

    function open() {
        custom.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        optionsList.style.display = 'block';

        // Position the dropdown in the document body for consistent Chrome behavior
        const bookingBar = document.querySelector('.booking-bar-modern');
        if (bookingBar) {
            const dateContainer = bookingBar.querySelector('.date-container');
            const bookingRect = bookingBar.getBoundingClientRect();
            const dateRect = dateContainer ? dateContainer.getBoundingClientRect() : null;
            const bookingPaddingLeft = parseFloat(getComputedStyle(bookingBar).paddingLeft) || 0;

            // compute width up to the start of the date container
            let targetWidth = bookingBar.clientWidth;
            if (dateRect) {
                targetWidth = Math.max(200, dateRect.left - bookingRect.left - bookingPaddingLeft - 8); // 8px gap
            }

            const left = bookingRect.left + bookingPaddingLeft + window.scrollX;
            const top = bookingRect.bottom + 12 + window.scrollY;

            // append to booking bar (keeps styling consistent across browsers)
            if (optionsList.parentElement !== bookingBar) {
                bookingBar.appendChild(optionsList);
            }
            optionsList.classList.remove('floating');
            optionsList.style.position = 'absolute';
            optionsList.style.left = '0';
            optionsList.style.top = 'calc(100% + 12px)';
            optionsList.style.width = targetWidth + 'px';
            optionsList.style.maxWidth = '1100px';
            optionsList.style.zIndex = 3000;
        }

        // attach reposition handlers
        window.addEventListener('resize', reposition);
        window.addEventListener('scroll', reposition, true);

        // focus first visible option
        const sel = options.find(o => o.getAttribute('aria-selected') === 'true');
        (sel || options[0]).focus();
    }

    function reposition() {
        const bookingBar = document.querySelector('.booking-bar-modern');
        if (!bookingBar || !custom.classList.contains('open')) return;
        const bookingRect = bookingBar.getBoundingClientRect();
        const dateContainer = bookingBar.querySelector('.date-container');
        const dateRect = dateContainer ? dateContainer.getBoundingClientRect() : null;
        const bookingPaddingLeft = parseFloat(getComputedStyle(bookingBar).paddingLeft) || 0;
        let targetWidth = bookingBar.clientWidth;
        if (dateRect) {
            targetWidth = Math.max(200, dateRect.left - bookingRect.left - bookingPaddingLeft - 8);
        }
        const left = bookingRect.left + bookingPaddingLeft + window.scrollX;
        const top = bookingRect.bottom + 12 + window.scrollY;
        optionsList.style.left = left + 'px';
        optionsList.style.top = top + 'px';
        optionsList.style.width = targetWidth + 'px';
    }

    function close() {
        // Si ya está cerrado, no hacer nada (evita focus innecesario)
        if (!custom.classList.contains('open')) return;
        
        custom.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
        optionsList.style.display = 'none';

        // remove floating behavior and move back into the component if needed
        if (optionsList.parentElement === document.body) {
            optionsList.classList.remove('floating');
            optionsList.style.position = '';
            optionsList.style.left = '';
            optionsList.style.top = '';
            optionsList.style.width = '';
            optionsList.style.maxWidth = '';
            optionsList.style.zIndex = '';
            custom.appendChild(optionsList);
        }

        // remove handlers
        window.removeEventListener('resize', reposition);
        window.removeEventListener('scroll', reposition, true);

        // No hacer focus si algún modal está visible (para no robar foco de forms)
        const detalleModal = document.getElementById('detalleHotelModal');
        const fichaModal = document.getElementById('fichaHotelModal');
        const modalReserva = document.getElementById('modalReserva');
        const wizardModal = document.querySelector('.wizard-modal');
        
        const isAnyModalVisible = 
            (detalleModal && detalleModal.style.display !== 'none') ||
            (fichaModal && fichaModal.style.display !== 'none') ||
            (modalReserva && modalReserva.style.display !== 'none') ||
            (wizardModal && wizardModal.style.display !== 'none');
        
        if (!isAnyModalVisible) {
            trigger.focus();
        }
    }

    function selectOption(opt) {
        options.forEach(o => {
            o.setAttribute('aria-selected', 'false');
            o.setAttribute('tabindex', '-1');
        });
        opt.setAttribute('aria-selected', 'true');
        opt.setAttribute('tabindex', '0');
        valueEl.textContent = opt.textContent;
        hidden.value = opt.dataset.value || opt.textContent;
    }

    // Hook up events
    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        if (custom.classList.contains('open')) close(); else open();
    });

    trigger.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
            e.preventDefault(); open();
        }
    });

    options.forEach((opt, idx) => {
        opt.addEventListener('click', (e) => { selectOption(opt); close(); });

        opt.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); const next = options[(idx + 1) % options.length]; next.focus(); }
            if (e.key === 'ArrowUp') { e.preventDefault(); const prev = options[(idx - 1 + options.length) % options.length]; prev.focus(); }
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectOption(opt); close(); }
            if (e.key === 'Escape') { e.preventDefault(); close(); }
        });
    });

    // Close when clicking outside (allow clicks inside the optionsList whether it's appended to bookingBar or body)
    document.addEventListener('click', (e) => {
        // don't close when interacting with modals (inputs) to avoid stealing focus
        const modal = document.getElementById('modalReserva');
        const detalleModal = document.getElementById('detalleHotelModal');
        if (modal && modal.contains(e.target)) return;
        if (detalleModal && detalleModal.contains(e.target)) return;
        if (!custom.contains(e.target) && !optionsList.contains(e.target)) close();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

    // Set initial value
    const initial = hidden.value || 'Destino';
    const start = options.find(o => o.dataset.value === initial) || options[0];
    selectOption(start);

    // -------- Custom select component for guests --------
    const customGuests = document.getElementById('custom-guests');
    if (customGuests) {
        const triggerGuests = customGuests.querySelector('.custom-select__trigger');
        const optionsListGuests = customGuests.querySelector('.custom-select__options');
        const optionsGuests = Array.from(customGuests.querySelectorAll('.custom-select__option'));
        const valueElGuests = customGuests.querySelector('.custom-select__value');
        const hiddenGuests = document.getElementById('main-guests');

        // Initialize
        optionsListGuests.style.display = 'none';
        customGuests.classList.remove('open');

        function openGuests() {
            customGuests.classList.add('open');
            triggerGuests.setAttribute('aria-expanded', 'true');
            optionsListGuests.style.display = 'block';

            // Position the dropdown
            const bookingBar = document.querySelector('.booking-bar-modern');
            if (bookingBar) {
                if (optionsListGuests.parentElement !== bookingBar) {
                    bookingBar.appendChild(optionsListGuests);
                }
                optionsListGuests.classList.add('guests-dropdown');
                optionsListGuests.style.position = 'absolute';
                optionsListGuests.style.right = '20px';
                optionsListGuests.style.left = 'auto';
                optionsListGuests.style.top = 'calc(100% + 12px)';
                optionsListGuests.style.width = '220px';
                optionsListGuests.style.zIndex = 3000;
            }

            // focus first visible option
            const sel = optionsGuests.find(o => o.getAttribute('aria-selected') === 'true');
            (sel || optionsGuests[0]).focus();
        }

        function closeGuests() {
            // Si ya está cerrado, no hacer nada (evita focus innecesario)
            if (!customGuests.classList.contains('open')) return;
            
            customGuests.classList.remove('open');
            triggerGuests.setAttribute('aria-expanded', 'false');
            optionsListGuests.style.display = 'none';

            // No hacer focus si algún modal está visible (para no robar foco de forms)
            const detalleModal = document.getElementById('detalleHotelModal');
            const fichaModal = document.getElementById('fichaHotelModal');
            const modalReserva = document.getElementById('modalReserva');
            const wizardModal = document.querySelector('.wizard-modal');
            
            const isAnyModalVisible = 
                (detalleModal && detalleModal.style.display !== 'none') ||
                (fichaModal && fichaModal.style.display !== 'none') ||
                (modalReserva && modalReserva.style.display !== 'none') ||
                (wizardModal && wizardModal.style.display !== 'none');
            
            if (!isAnyModalVisible) {
                triggerGuests.focus();
            }
        }

        function selectOptionGuests(opt) {
            optionsGuests.forEach(o => {
                o.setAttribute('aria-selected', 'false');
                o.setAttribute('tabindex', '-1');
            });
            opt.setAttribute('aria-selected', 'true');
            opt.setAttribute('tabindex', '0');
            valueElGuests.textContent = opt.textContent;
            hiddenGuests.value = opt.dataset.value || opt.textContent;
        }

        // Hook up events
        triggerGuests.addEventListener('click', (e) => {
            e.stopPropagation();
            if (customGuests.classList.contains('open')) closeGuests(); else openGuests();
        });

        triggerGuests.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
                e.preventDefault(); openGuests();
            }
        });

        optionsGuests.forEach((opt, idx) => {
            opt.addEventListener('click', (e) => { selectOptionGuests(opt); closeGuests(); });

            opt.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowDown') { e.preventDefault(); const next = optionsGuests[(idx + 1) % optionsGuests.length]; next.focus(); }
                if (e.key === 'ArrowUp') { e.preventDefault(); const prev = optionsGuests[(idx - 1 + optionsGuests.length) % optionsGuests.length]; prev.focus(); }
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectOptionGuests(opt); closeGuests(); }
                if (e.key === 'Escape') { e.preventDefault(); closeGuests(); }
            });
        });

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            const modal = document.getElementById('modalReserva');
            const detalleModal = document.getElementById('detalleHotelModal');
            if (modal && modal.contains(e.target)) return;
            if (detalleModal && detalleModal.contains(e.target)) return;
            if (!customGuests.contains(e.target) && !optionsListGuests.contains(e.target)) closeGuests();
        });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeGuests(); });

        // Set initial value (2 personas)
        const initialGuests = hiddenGuests.value || '2';
        const startGuests = optionsGuests.find(o => o.dataset.value === initialGuests) || optionsGuests[1];
        selectOptionGuests(startGuests);
    }

    // Date inputs con Flatpickr
    const checkin = document.getElementById('checkin');
    const checkout = document.getElementById('checkout');
    
    // Verificar que Flatpickr esté disponible
    if (checkin && checkout) {
        if (typeof flatpickr === 'undefined') {
            console.error('Flatpickr no está cargado. Usando inputs nativos.');
            // Fallback: convertir a inputs de fecha nativos
            checkin.type = 'date';
            checkout.type = 'date';
            checkin.removeAttribute('readonly');
            checkout.removeAttribute('readonly');
            
            const today = new Date().toISOString().split('T')[0];
            checkin.min = today;
            checkout.min = today;
            
            checkin.addEventListener('change', () => {
                if (checkin.value) {
                    checkout.min = checkin.value;
                    if (checkout.value && checkout.value < checkin.value) {
                        checkout.value = checkin.value;
                    }
                }
            });
        } else {
            const today = new Date();
            
            // Configuración del calendario de entrada
            const fpCheckin = flatpickr(checkin, {
                locale: 'es',
                dateFormat: 'd/m/Y',
                minDate: 'today',
                disableMobile: true,
                clickOpens: true,
                allowInput: false,
                static: false,
                appendTo: document.body,
                onChange: function(selectedDates) {
                    if (selectedDates.length > 0) {
                        // Actualizar fecha mínima de checkout
                        fpCheckout.set('minDate', selectedDates[0]);
                        // Si checkout es anterior a checkin, limpiarlo
                        if (fpCheckout.selectedDates[0] && fpCheckout.selectedDates[0] < selectedDates[0]) {
                            fpCheckout.clear();
                        }
                    }
                }
            });
            
            // Configuración del calendario de salida
            const fpCheckout = flatpickr(checkout, {
                locale: 'es',
                dateFormat: 'd/m/Y',
                minDate: 'today',
                disableMobile: true,
                clickOpens: true,
                allowInput: false,
                static: false,
                appendTo: document.body
            });
            
            // Hacer que el wrapper también abra el calendario (para clicks en la etiqueta)
            document.querySelectorAll('.date-picker-wrapper').forEach(wrapper => {
                wrapper.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    const inputId = this.dataset.input;
                    const input = document.getElementById(inputId);
                    
                    if (input && input._flatpickr) {
                        // Cerrar el otro calendario si está abierto
                        if (inputId === 'checkin' && fpCheckout.isOpen) {
                            fpCheckout.close();
                        } else if (inputId === 'checkout' && fpCheckin.isOpen) {
                            fpCheckin.close();
                        }
                        
                        // Abrir este calendario
                        setTimeout(() => {
                            input._flatpickr.open();
                        }, 0);
                    }
                });
            });
            
            // Asegurar que los inputs abran el calendario en Chrome
            [checkin, checkout].forEach(input => {
                input.addEventListener('focus', function() {
                    if (this._flatpickr && !this._flatpickr.isOpen) {
                        this._flatpickr.open();
                    }
                });
            });
        }
    }
});

// =====================
// CARRUSEL DE PROMOCIONES
// =====================
document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.querySelector('.promo-carousel');
    if (!carousel) return;
    
    const slidesContainer = carousel.querySelector('.carousel-slides');
    const slides = carousel.querySelectorAll('.carousel-slide');
    const dotsContainer = carousel.querySelector('.carousel-dots');
    const prevArrow = carousel.querySelector('.carousel-arrow.prev');
    const nextArrow = carousel.querySelector('.carousel-arrow.next');
    
    if (!slides.length) return;
    
    let currentIndex = 0;
    let autoplayInterval = null;
    const autoplayDelay = 4000; // 4 segundos
    
    // Crear dots
    slides.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    const dots = dotsContainer.querySelectorAll('.dot');
    
    function updateCarousel() {
        slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
        resetAutoplay();
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    }
    
    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateCarousel();
    }
    
    function startAutoplay() {
        if (autoplayInterval) clearInterval(autoplayInterval);
        autoplayInterval = setInterval(nextSlide, autoplayDelay);
    }
    
    function stopAutoplay() {
        if (autoplayInterval) {
            clearInterval(autoplayInterval);
            autoplayInterval = null;
        }
    }
    
    function resetAutoplay() {
        stopAutoplay();
        startAutoplay();
    }
    
    // Flechas de navegación
    if (prevArrow) {
        prevArrow.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            prevSlide();
            resetAutoplay();
            return false;
        });
    }
    
    if (nextArrow) {
        nextArrow.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            nextSlide();
            resetAutoplay();
            return false;
        });
    }
    
    // Touch/swipe para móviles
    let touchStartX = 0;
    let touchEndX = 0;
    const swipeThreshold = 50;
    
    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoplay();
    }, { passive: true });
    
    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) nextSlide();
            else prevSlide();
        }
        resetAutoplay();
    }, { passive: true });
    
    // Pausar al hover
    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', startAutoplay);
    
    // Iniciar
    startAutoplay();
});

// =====================
// MODAL INFO FOOTER
// =====================
const infoContent = {
    'quienes-somos': `
        <h2>¿Quiénes somos?</h2>
        <p>
            <strong>ReservaTuDestino</strong> es una empresa uruguaya dedicada a conectar viajeros con los mejores 
            alojamientos del país. Desde 2015, trabajamos para hacer realidad las vacaciones soñadas de miles de 
            familias y viajeros.
        </p>
        <div class="highlight-box">
            <p><strong>Nuestra misión:</strong> Facilitar el acceso a experiencias de viaje únicas, ofreciendo 
            opciones de alojamiento de calidad a precios accesibles.</p>
        </div>
        <h3>Nuestros valores</h3>
        <ul>
            <li>Compromiso con la satisfacción del cliente</li>
            <li>Transparencia en todas nuestras operaciones</li>
            <li>Calidad garantizada en cada alojamiento</li>
            <li>Atención personalizada y cercana</li>
            <li>Innovación constante en nuestros servicios</li>
        </ul>
        <h3>¿Por qué elegirnos?</h3>
        <p>
            Contamos con más de 10 años de experiencia en el sector turístico uruguayo. Nuestro equipo de 
            profesionales trabaja día a día para brindarte la mejor experiencia de reserva y las mejores 
            opciones de alojamiento en los destinos más hermosos de Uruguay.
        </p>
        <p>
            Hemos ayudado a más de <strong>50.000 viajeros</strong> a encontrar su estadía ideal, y seguimos 
            creciendo gracias a la confianza de nuestros clientes.
        </p>
    `,
    'formas-pago': `
        <h2>Formas de pago</h2>
        <p>En ReservaTuDestino queremos que tu reserva sea lo más cómoda posible. Por eso, aceptamos múltiples 
        formas de pago para que elijas la que mejor se adapte a tus necesidades.</p>
        
        <div class="payment-methods">
            <div class="payment-card">
                <div class="icon">💳</div>
                <span>Tarjetas de crédito</span>
            </div>
            <div class="payment-card">
                <div class="icon">💳</div>
                <span>Tarjetas de débito</span>
            </div>
            <div class="payment-card">
                <div class="icon">🏦</div>
                <span>Transferencia bancaria</span>
            </div>
            <div class="payment-card">
                <div class="icon">💵</div>
                <span>Efectivo</span>
            </div>
            <div class="payment-card">
                <div class="icon">📱</div>
                <span>MercadoPago</span>
            </div>
            <div class="payment-card">
                <div class="icon">🔄</div>
                <span>Cuotas sin interés</span>
            </div>
        </div>
        
        <h3>Tarjetas aceptadas</h3>
        <ul>
            <li>Visa (crédito y débito)</li>
            <li>Mastercard (crédito y débito)</li>
            <li>American Express</li>
            <li>OCA</li>
            <li>Cabal</li>
            <li>Lider</li>
        </ul>
        
        <h3>Cuotas disponibles</h3>
        <p>Ofrecemos planes de financiación de hasta <strong>12 cuotas sin interés</strong> con tarjetas 
        seleccionadas. Consultá las promociones vigentes al momento de tu reserva.</p>
        
        <div class="highlight-box">
            <p><strong>Importante:</strong> El pago de la seña se realiza al momento de la reserva. El saldo 
            restante puede abonarse directamente en el hotel según las condiciones de cada establecimiento.</p>
        </div>
    `,
    'faq': `
        <h2>Preguntas frecuentes</h2>
        
        <div class="faq-item">
            <h4>¿Cómo realizo una reserva?</h4>
            <p>Podés realizar tu reserva directamente desde nuestra web seleccionando el destino, fechas y 
            cantidad de pasajeros. También podés contactarnos por WhatsApp o teléfono y nuestro equipo te 
            asistirá en todo el proceso.</p>
        </div>
        
        <div class="faq-item">
            <h4>¿Puedo cancelar o modificar mi reserva?</h4>
            <p>Sí, las reservas pueden modificarse o cancelarse según las políticas de cada establecimiento. 
            Te recomendamos consultar las condiciones específicas al momento de reservar. Las cancelaciones 
            con más de 7 días de anticipación generalmente no tienen penalidad.</p>
        </div>
        
        <div class="faq-item">
            <h4>¿Qué incluye el precio de la estadía?</h4>
            <p>El precio publicado incluye el alojamiento para la cantidad de noches y personas indicadas. 
            Algunos hoteles incluyen desayuno. Los servicios adicionales como spa, excursiones o comidas 
            extra se abonan directamente en el establecimiento.</p>
        </div>
        
        <div class="faq-item">
            <h4>¿Cuándo debo pagar?</h4>
            <p>Al confirmar la reserva se abona una seña (generalmente del 30% al 50% del total). El saldo 
            restante se paga directamente en el hotel al momento del check-in o check-out, según la política 
            del establecimiento.</p>
        </div>
        
        <div class="faq-item">
            <h4>¿Qué documentación necesito para hospedarme?</h4>
            <p>Para huéspedes uruguayos: cédula de identidad vigente. Para extranjeros: pasaporte o documento 
            de identidad de su país de origen.</p>
        </div>
        
        <div class="faq-item">
            <h4>¿Los precios incluyen impuestos?</h4>
            <p>Sí, todos los precios publicados incluyen IVA. Para extranjeros, algunos hoteles ofrecen 
            exoneración del IVA presentando el pasaporte.</p>
        </div>
        
        <div class="faq-item">
            <h4>¿Puedo solicitar habitación con vista al mar?</h4>
            <p>Las preferencias de habitación pueden solicitarse al momento de la reserva. Están sujetas a 
            disponibilidad y en algunos casos pueden tener costo adicional.</p>
        </div>
    `,
    'ayuda': `
        <h2>Centro de Ayuda</h2>
        <p>Estamos aquí para ayudarte. Nuestro equipo de atención al cliente está disponible para resolver 
        todas tus consultas.</p>
        
        <h3>Canales de contacto</h3>
        <div class="contact-info">
            <div class="contact-item">
                <svg viewBox="0 0 24 24" width="20" height="20"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/></svg>
                WhatsApp: 5491151238287
            </div>
            <div class="contact-item">
                <svg viewBox="0 0 24 24" width="20" height="20"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                Tel: 0800-800-8888
            </div>
        </div>
        
        <h3>Horarios de atención</h3>
        <ul>
            <li>Lunes a Sábados: 8:00 a 22:00 hs</li>
            <li>Domingos y feriados: 9:00 a 18:00 hs</li>
        </ul>
        
        <h3>¿Cómo podemos ayudarte?</h3>
        <ul>
            <li>Consultas sobre disponibilidad y precios</li>
            <li>Asistencia para realizar tu reserva</li>
            <li>Modificaciones o cancelaciones</li>
            <li>Información sobre destinos y hoteles</li>
            <li>Reclamos y sugerencias</li>
            <li>Facturación y pagos</li>
        </ul>
        
        <div class="highlight-box">
            <p><strong>Tip:</strong> Para una atención más rápida, tené a mano tu número de reserva al 
            contactarnos.</p>
        </div>
    `,
    'ley-24240': `
        <h2>Ley 24.240 - Defensa del Consumidor</h2>
        <p>En ReservaTuDestino cumplimos con todas las disposiciones de la Ley 24.240 de Defensa del 
        Consumidor de Argentina, garantizando tus derechos como consumidor.</p>
        
        <h3>Tus derechos como consumidor</h3>
        <ul>
            <li>Recibir información veraz, detallada, eficaz y suficiente sobre los servicios ofrecidos</li>
            <li>Libertad de elección y condiciones de trato equitativo y digno</li>
            <li>Protección de tus intereses económicos</li>
            <li>Acceso a mecanismos de solución de conflictos</li>
            <li>Educación para el consumo</li>
        </ul>
        
        <h3>Derecho de arrepentimiento</h3>
        <p>De acuerdo con el artículo 34 de la Ley 24.240, en las operaciones realizadas fuera de los 
        establecimientos comerciales y las realizadas por medios electrónicos, el consumidor tiene derecho 
        a revocar la aceptación durante el plazo de <strong>10 días corridos</strong> contados a partir de 
        la entrega del bien o celebración del contrato.</p>
        
        <div class="highlight-box">
            <p><strong>Importante:</strong> Este derecho no aplica cuando el servicio haya comenzado a 
            ejecutarse con el consentimiento previo y expreso del consumidor.</p>
        </div>
        
        <h3>Organismo de control</h3>
        <p>Ante cualquier reclamo, podés comunicarte con:</p>
        <ul>
            <li>Dirección General de Defensa y Protección del Consumidor</li>
            <li>Teléfono: 0800-666-1518</li>
            <li>Web: www.argentina.gob.ar/produccion/defensadelconsumidor</li>
        </ul>
    `,
    'condiciones': `
        <h2>Condiciones Generales de Contratación</h2>
        
        <h3>1. Objeto</h3>
        <p>Las presentes condiciones regulan la relación entre ReservaTuDestino y los usuarios que 
        contraten servicios de alojamiento a través de nuestra plataforma.</p>
        
        <h3>2. Reservas</h3>
        <ul>
            <li>Las reservas se confirman una vez recibido el pago de la seña correspondiente</li>
            <li>Los precios están expresados en dólares estadounidenses (USD)</li>
            <li>Los precios pueden variar sin previo aviso hasta la confirmación de la reserva</li>
            <li>Las tarifas no incluyen servicios no especificados expresamente</li>
        </ul>
        
        <h3>3. Pagos</h3>
        <ul>
            <li>La seña de reserva varía entre el 30% y 50% según el establecimiento</li>
            <li>El saldo se abona directamente en el hotel o según se acuerde</li>
            <li>Los pagos con tarjeta pueden tener recargos según la forma de financiación</li>
        </ul>
        
        <h3>4. Cancelaciones</h3>
        <ul>
            <li>Cancelación con más de 7 días: devolución total de la seña</li>
            <li>Cancelación entre 3 y 7 días: devolución del 50% de la seña</li>
            <li>Cancelación con menos de 3 días: sin devolución</li>
            <li>No show: sin devolución y cargo adicional de una noche</li>
        </ul>
        
        <h3>5. Modificaciones</h3>
        <p>Las modificaciones de fecha están sujetas a disponibilidad y deben solicitarse con al menos 
        48 horas de anticipación. Pueden aplicarse diferencias de tarifa.</p>
        
        <h3>6. Responsabilidades</h3>
        <p>ReservaTuDestino actúa como intermediario entre el cliente y los establecimientos hoteleros. 
        Los servicios son prestados directamente por cada hotel, siendo estos los responsables de su 
        correcta ejecución.</p>
    `,
    'seguridad': `
        <h2>Política de Seguridad</h2>
        <p>En ReservaTuDestino, la seguridad de tu información es nuestra prioridad. Implementamos las 
        más avanzadas medidas de protección para garantizar transacciones seguras.</p>
        
        <h3>Protección de datos</h3>
        <ul>
            <li>Conexión cifrada mediante protocolo SSL/TLS de 256 bits</li>
            <li>Servidores seguros con certificación PCI DSS</li>
            <li>Monitoreo continuo contra intrusiones</li>
            <li>Backups diarios de información</li>
            <li>Acceso restringido a datos sensibles</li>
        </ul>
        
        <h3>Pagos seguros</h3>
        <ul>
            <li>Procesamiento de pagos a través de plataformas certificadas</li>
            <li>No almacenamos datos completos de tarjetas de crédito</li>
            <li>Verificación de identidad en transacciones sospechosas</li>
            <li>Sistema antifraude activo 24/7</li>
        </ul>
        
        <h3>Buenas prácticas recomendadas</h3>
        <div class="highlight-box">
            <p>Te recomendamos:</p>
        </div>
        <ul>
            <li>Nunca compartas tus datos de acceso con terceros</li>
            <li>Verificá que la URL comience con "https://"</li>
            <li>No realices transacciones desde redes WiFi públicas</li>
            <li>Mantené actualizado tu navegador y antivirus</li>
            <li>Desconfiá de correos que soliciten datos personales</li>
        </ul>
        
        <h3>Reportar incidentes</h3>
        <p>Si detectás alguna actividad sospechosa o creés que tu información ha sido comprometida, 
        contactanos inmediatamente a través de nuestros canales de atención.</p>
    `,
    'privacidad': `
        <h2>Política de Privacidad</h2>
        <p>Esta política describe cómo ReservaTuDestino recopila, utiliza y protege tu información 
        personal.</p>
        
        <h3>Información que recopilamos</h3>
        <ul>
            <li>Datos de identificación: nombre, email, teléfono, documento</li>
            <li>Datos de pago: información necesaria para procesar transacciones</li>
            <li>Datos de navegación: cookies, IP, dispositivo utilizado</li>
            <li>Preferencias de viaje: destinos de interés, historial de reservas</li>
        </ul>
        
        <h3>Uso de la información</h3>
        <ul>
            <li>Procesar y gestionar tus reservas</li>
            <li>Comunicarnos contigo sobre tu reserva</li>
            <li>Enviarte ofertas y promociones (con tu consentimiento)</li>
            <li>Mejorar nuestros servicios y experiencia de usuario</li>
            <li>Cumplir con obligaciones legales</li>
        </ul>
        
        <h3>Compartir información</h3>
        <p>Compartimos tu información únicamente con:</p>
        <ul>
            <li>Los hoteles donde realizás tu reserva (datos necesarios para el hospedaje)</li>
            <li>Procesadores de pago (para completar transacciones)</li>
            <li>Autoridades (cuando sea requerido legalmente)</li>
        </ul>
        
        <h3>Tus derechos</h3>
        <ul>
            <li>Acceder a tus datos personales</li>
            <li>Solicitar la corrección de datos inexactos</li>
            <li>Solicitar la eliminación de tus datos</li>
            <li>Oponerte al tratamiento de tus datos</li>
            <li>Revocar tu consentimiento en cualquier momento</li>
        </ul>
        
        <div class="highlight-box">
            <p>Para ejercer tus derechos o realizar consultas sobre privacidad, contactanos a través de 
            nuestros canales de atención.</p>
        </div>
    `,
    'terminos': `
        <h2>Términos y Condiciones de Uso del Sitio</h2>
        <p>Al acceder y utilizar el sitio web de ReservaTuDestino, aceptás los siguientes términos y 
        condiciones.</p>
        
        <h3>1. Aceptación</h3>
        <p>El uso de este sitio implica la aceptación plena de estos términos. Si no estás de acuerdo, 
        te pedimos que no utilices nuestros servicios.</p>
        
        <h3>2. Uso del sitio</h3>
        <ul>
            <li>El contenido es únicamente para uso personal y no comercial</li>
            <li>Está prohibido copiar, modificar o distribuir el contenido sin autorización</li>
            <li>No está permitido el uso de bots o sistemas automatizados</li>
            <li>Debés proporcionar información veraz al realizar reservas</li>
        </ul>
        
        <h3>3. Propiedad intelectual</h3>
        <p>Todos los contenidos del sitio (textos, imágenes, logos, diseños) son propiedad de 
        ReservaTuDestino o de sus respectivos propietarios y están protegidos por las leyes de 
        propiedad intelectual.</p>
        
        <h3>4. Contenido de terceros</h3>
        <p>Las imágenes y descripciones de los hoteles son proporcionadas por cada establecimiento. 
        ReservaTuDestino no se responsabiliza por inexactitudes en dicho contenido.</p>
        
        <h3>5. Enlaces externos</h3>
        <p>Nuestro sitio puede contener enlaces a sitios de terceros. No somos responsables del 
        contenido ni de las políticas de privacidad de dichos sitios.</p>
        
        <h3>6. Limitación de responsabilidad</h3>
        <p>ReservaTuDestino no será responsable por:</p>
        <ul>
            <li>Interrupciones o errores en el funcionamiento del sitio</li>
            <li>Daños derivados del uso o imposibilidad de uso del sitio</li>
            <li>Pérdida de datos o información</li>
            <li>Acciones de terceros que afecten el sitio</li>
        </ul>
        
        <h3>7. Modificaciones</h3>
        <p>Nos reservamos el derecho de modificar estos términos en cualquier momento. Las 
        modificaciones entrarán en vigor desde su publicación en el sitio.</p>
        
        <h3>8. Jurisdicción</h3>
        <p>Estos términos se rigen por las leyes de la República Oriental del Uruguay. Cualquier 
        controversia será sometida a los tribunales competentes de Montevideo.</p>
        
        <div class="highlight-box">
            <p><strong>Última actualización:</strong> Febrero 2026</p>
        </div>
    `
};

function abrirInfoModal(seccion) {
    const modal = document.getElementById('infoModal');
    const body = document.getElementById('infoModalBody');
    
    if (infoContent[seccion]) {
        body.innerHTML = infoContent[seccion];
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function cerrarInfoModal() {
    document.getElementById('infoModal').style.display = 'none';
    document.body.style.overflow = '';
}

function cerrarInfoModalBackdrop(event) {
    if (event.target === event.currentTarget) {
        cerrarInfoModal();
    }
}

// Cerrar modal con Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const infoModal = document.getElementById('infoModal');
        if (infoModal && infoModal.style.display !== 'none') {
            cerrarInfoModal();
        }
    }
});

/* ========== CHAT WIDGET FUNCIONES ========== */
let chatMessages = [];

function openChatWidget() {
    const chatContainer = document.querySelector('.chat-container');
    const chatToggleBtn = document.getElementById('chatToggleBtn');
    chatContainer.classList.add('visible');
    chatToggleBtn.classList.add('hidden');
    
    // Focus en el input
    const chatInput = document.getElementById('chatInput');
    setTimeout(() => chatInput.focus(), 300);
}

function closeChatWidget() {
    const chatContainer = document.querySelector('.chat-container');
    const chatToggleBtn = document.getElementById('chatToggleBtn');
    chatContainer.classList.remove('visible');
    chatToggleBtn.classList.remove('hidden');
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendChatMessage();
    }
}

async function sendChatMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();
    
    if (!message) return;
    
    // Agregar mensaje del usuario
    addChatMessage('user', message);
    chatInput.value = '';
    
    // Mostrar indicador de escritura
    showChatLoading();
    
    try {
        // Llamar a la API de chat
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: message,
                hotelData: hotelesData,
                conversationHistory: chatMessages
            })
        });
        
        if (!response.ok) {
            throw new Error('Error en respuesta del servidor');
        }
        
        const data = await response.json();
        removeChatLoading();
        
        // Agregar respuesta del bot
        if (data.response) {
            addChatMessage('bot', data.response);
        }
        
        // Si hay hoteles sugeridos, mostrarlos
        if (data.suggestedHotels && data.suggestedHotels.length > 0) {
            displayHotelSuggestions(data.suggestedHotels);
        }
        
    } catch (error) {
        console.error('Error al enviar mensaje:', error);
        removeChatLoading();
        addChatMessage('bot', 'Disculpa, hubo un error. Por favor intenta de nuevo.');
    }
}

function addChatMessage(sender, text) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}-message`;
    
    const textWrapper = document.createElement('p');
    textWrapper.textContent = text;
    messageDiv.appendChild(textWrapper);
    
    messagesContainer.appendChild(messageDiv);
    
    // Scroll al final
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Guardar en historial
    chatMessages.push({ role: sender === 'user' ? 'user' : 'assistant', content: text });
}

function showChatLoading() {
    const messagesContainer = document.getElementById('chatMessages');
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'chat-message bot-message';
    loadingDiv.id = 'chatLoading';
    
    const p = document.createElement('p');
    p.innerHTML = '<div class="chat-loading"><span></span><span></span><span></span></div>';
    loadingDiv.appendChild(p);
    
    messagesContainer.appendChild(loadingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function removeChatLoading() {
    const loadingDiv = document.getElementById('chatLoading');
    if (loadingDiv) {
        loadingDiv.remove();
    }
}

function displayHotelSuggestions(hotels) {
    const messagesContainer = document.getElementById('chatMessages');
    
    const suggestionsDiv = document.createElement('div');
    suggestionsDiv.className = 'chat-message bot-message';
    
    const container = document.createElement('div');
    container.style.width = '100%';
    
    hotels.forEach(hotel => {
        const hotelDiv = document.createElement('div');
        hotelDiv.className = 'hotel-suggestion';
        hotelDiv.onclick = () => {
            // Abrir el detalle del hotel
            abrirDetalleHotel(hotel.id);
            closeChatWidget();
        };
        
        const name = document.createElement('p');
        name.className = 'hotel-suggestion-name';
        name.textContent = hotel.nombre;
        
        const details = document.createElement('p');
        details.className = 'hotel-suggestion-details';
        details.textContent = `${hotel.destino} • ⭐ ${hotel.rating}/10 • $${hotel.precioFinal}/noche`;
        
        hotelDiv.appendChild(name);
        hotelDiv.appendChild(details);
        container.appendChild(hotelDiv);
    });
    
    suggestionsDiv.appendChild(container);
    messagesContainer.appendChild(suggestionsDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}