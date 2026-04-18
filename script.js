/**
 * Lógica de Negocio - ConIngenio
 * Manejo de Modo Noche, Renderizado dinámico y Validaciones de Formulario
 */

// --- 1. CONFIGURACIÓN DE DATOS (MOCKS PARA ENDPOINTS) ---
const mockServiciosData = [
    { id: 1, name: "Consultoría Digital", description: "Definimos su hoja de ruta tecnológica para maximizar la eficiencia y competitividad.", icon: "fa-chalkboard-teacher" },
    { id: 2, name: "Soluciones Multiexperiencia", description: "Desarrollamos aplicaciones consistentes en web, móvil, wearables y conversacionales.", icon: "fa-mobile-alt" },
    { id: 3, name: "Evolución de Ecosistemas", description: "Modernizamos sus sistemas legacy integrándolos con tecnologías modernas.", icon: "fa-sync" },
    { id: 4, name: "Soluciones Low-Code", description: "Aceleramos la entrega de aplicaciones de negocio con plataformas de desarrollo rápido.", icon: "fa-code" }
];

const mockNosotrosData = {
    mision: "Nuestra misión es proveer soluciones tecnológicas innovadoras y de alta calidad que impulsen el crecimiento y la transformación digital de nuestros clientes.",
    vision: "Ser reconocidos líderes en el mercado de consultoría y desarrollo de software en Latinoamérica, destacados por nuestra excelencia técnica y compromiso."
};

// --- 2. FUNCIONES DE RENDERIZADO (CORREGIDAS PARA EVITAR DUPLICIDAD) ---

function renderServicios() {
    const container = document.getElementById('services-container');
    if (!container) return;

    // Limpiamos el contenedor (esto evita que al recargar o navegar se dupliquen los servicios)
    container.innerHTML = ''; 
    
    mockServiciosData.forEach(service => {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.innerHTML = `
            <i class="fas ${service.icon} service-icon"></i>
            <h3>${service.name}</h3>
            <p>${service.description}</p>
        `;
        container.appendChild(card);
    });
}

function renderNosotros() {
    const container = document.getElementById('about-text-container');
    if (!container) return;

    // Limpiamos el contenedor antes de inyectar Misión y Visión
    container.innerHTML = `
        <h2>Sobre Nosotros</h2>
        <div class="about-item">
            <h3>Misión</h3>
            <p>${mockNosotrosData.mision}</p>
        </div>
        <div class="about-item">
            <h3>Visión</h3>
            <p>${mockNosotrosData.vision}</p>
        </div>
    `;
}

// --- 3. MANEJO DE EVENTOS ---

document.addEventListener('DOMContentLoaded', () => {
    // Selectores principales
    const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
    const body = document.body;
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('#nav-menu ul');
    const contactForm = document.getElementById('contact-form');

    // Cargar preferencia de tema (Día/Noche)
    const currentTheme = localStorage.getItem('theme') || 'light';
    body.className = `${currentTheme}-mode`;
    if (currentTheme === 'dark') toggleSwitch.checked = true;

    // Ejecutar renders iniciales
    renderServicios();
    renderNosotros();

    // Evento: Cambio de Tema
    toggleSwitch.addEventListener('change', (e) => {
        if (e.target.checked) {
            body.classList.replace('light-mode', 'dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.replace('dark-mode', 'light-mode');
            localStorage.setItem('theme', 'light');
        }
    });

    // Evento: Menú Hamburguesa (Móvil)
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('showing');
        menuToggle.classList.toggle('active');
    });

    // Evento: Envío de Formulario con Validación
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Limpiar errores previos en la interfaz
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
        document.querySelectorAll('input, select, textarea').forEach(el => el.classList.remove('error-input'));

        // Captura de datos
        const nombre = document.getElementById('nombre').value.trim();
        const servicio = document.getElementById('servicio').value;
        const mensaje = document.getElementById('mensaje').value.trim();
        const status = document.getElementById('form-status');

        let isValid = true;

        // Validaciones manuales
        if (nombre.length < 3) {
            document.getElementById('error-nombre').textContent = 'Mínimo 3 caracteres.';
            document.getElementById('nombre').classList.add('error-input');
            isValid = false;
        }

        if (!servicio) {
            document.getElementById('error-servicio').textContent = 'Seleccione un servicio.';
            document.getElementById('servicio').classList.add('error-input');
            isValid = false;
        }

        if (mensaje.length < 10) {
            document.getElementById('error-mensaje').textContent = 'El mensaje es muy corto.';
            document.getElementById('mensaje').classList.add('error-input');
            isValid = false;
        }

        if (isValid) {
            // SALIDA POR CONSOLA (Requerimiento de Evaluación)
            console.group("%c--- Formulario de Contacto Recibido ---", "color: #007bff; font-weight: bold;");
            console.log("Nombre:", nombre);
            console.log("Servicio:", servicio);
            console.log("Mensaje:", mensaje);
            console.groupEnd();

            // Feedback visual al usuario
            status.textContent = '¡Mensaje enviado! (Revisar consola del navegador)';
            status.className = 'form-status success';
            contactForm.reset();
        } else {
            status.textContent = 'Por favor, corrija los errores.';
            status.className = 'form-status error';
        }
    });
});