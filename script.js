// --- CONFIGURACIÓN DE DATOS ---
const servicios = [
    { n: "Consultoría Digital", i: "fa-chalkboard-teacher", d: "Estrategias de transformación." },
    { n: "Soluciones Móviles", i: "fa-mobile-alt", d: "Desarrollo iOS y Android." },
    { n: "Evolución IT", i: "fa-sync", d: "Modernización de sistemas." },
    { n: "Soluciones Low-Code", i: "fa-code", d: "Entrega rápida de software." }
];

const nosotros = {
    m: "Nuestra misión es proveer soluciones tecnológicas innovadoras que impulsen el crecimiento de nuestros clientes.",
    v: "Ser líderes regionales en consultoría de software, destacados por nuestra excelencia técnica."
};

const valores = ["Innovación", "Calidad Técnica", "Compromiso", "Ética"];

// --- RENDERIZACIÓN DE CONTENIDO ---
function cargarContenido() {
    // 1. Servicios
    const sContainer = document.getElementById('services-container');
    if (sContainer) {
        sContainer.innerHTML = ''; 
        servicios.forEach(s => {
            const div = document.createElement('div');
            div.className = 'service-card';
            div.innerHTML = `<i class="fas ${s.i}"></i><h3>${s.n}</h3><p>${s.d}</p>`;
            sContainer.appendChild(div);
        });
    }

    // 2. Nosotros
    const tContainer = document.getElementById('about-text-container');
    if (tContainer) {
        tContainer.innerHTML = `
            <h2>Sobre Nosotros</h2>
            <h3>Misión</h3><p>${nosotros.m}</p>
            <h3>Visión</h3><p>${nosotros.v}</p>
        `;
    }

    // 3. Valores (Limpieza total garantizada)
    const vList = document.getElementById('values-list');
    if (vList) {
        vList.innerHTML = ''; 
        valores.forEach(v => {
            const li = document.createElement('li');
            li.innerHTML = `<i class="fas fa-check-circle"></i> <span>${v}</span>`;
            vList.appendChild(li);
        });
    }
}

// --- EVENTOS INTERACTIVOS ---

// 1. Modo Noche
document.getElementById('checkbox').addEventListener('change', (e) => {
    const theme = e.target.checked ? 'dark-mode' : 'light-mode';
    document.body.className = theme;
    localStorage.setItem('theme', theme);
});

// 2. Formulario y Consola
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
        nombre: document.getElementById('nombre').value,
        servicio: document.getElementById('servicio').value,
        mensaje: document.getElementById('mensaje').value,
        timestamp: new Date().toLocaleString()
    };
    
    // REQUERIMIENTO: Mostrar en consola
    console.log("%c--- NUEVO CONTACTO RECIBIDO ---", "color: #007bff; font-weight: bold; font-size: 14px;");
    console.table(data);

    const status = document.getElementById('form-status');
    status.innerHTML = "¡Mensaje enviado con éxito! (Revisar consola)";
    status.style.color = "#28a745";
    
    e.target.reset();
});

// --- INICIALIZACIÓN ---
document.addEventListener('DOMContentLoaded', () => {
    // Restaurar tema guardado
    const savedTheme = localStorage.getItem('theme') || 'light-mode';
    document.body.className = savedTheme;
    document.getElementById('checkbox').checked = (savedTheme === 'dark-mode');
    
    cargarContenido();
});