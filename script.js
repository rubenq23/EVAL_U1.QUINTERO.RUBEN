// --- DATOS ---
// Estos arreglos contienen la info que se va a pintar en la web; si quiero cambiar un servicio o valor, se hace desde aquí
const serviciosData = [
    { n: "Consultoría Digital", i: "fa-chalkboard-teacher", d: "Estrategias de transformación." },
    { n: "Soluciones Móviles", i: "fa-mobile-alt", d: "Desarrollo iOS y Android." },
    { n: "Evolución IT", i: "fa-sync", d: "Modernización de sistemas legacy." },
    { n: "Soluciones Low-Code", i: "fa-code", d: "Entrega rápida de software." }
];

const valores = ["Innovación", "Calidad Técnica", "Compromiso", "Ética"];

// --- 1. RENDERIZADO (Diseño Inmersivo) ---
// Esta función agarra los datos de arriba y los mete en el HTML usando map y template strings
function init() {
    const sGrid = document.getElementById('services-container');
    if (sGrid) {
        sGrid.innerHTML = serviciosData.map(s => `
            <div class="service-card reveal-item"> <i class="fas ${s.i}"></i>
                <h3>${s.n}</h3>
                <p>${s.d}</p>
            </div>
        `).join('');
    }

    const vList = document.getElementById('values-list');
    if (vList) {
        // Limpio la lista primero para que no se dupliquen los valores al recargar o inicializar
        vList.innerHTML = ''; 
        valores.forEach(v => {
            const li = document.createElement('li');
            li.innerHTML = `<i class="fas fa-check-circle"></i><span>${v}</span>`;
            vList.appendChild(li);
        });
    }

    const tContainer = document.getElementById('about-text-container');
    if (tContainer) {
        // Inyecto el contenido de la misión y visión directamente en el card de "Sobre nosotros"
        tContainer.innerHTML = `<h2>Sobre Nosotros</h2><div class="about-item"><h3>Misión</h3><p>Impulsar el crecimiento digital.</p></div><div class="about-item"><h3>Visión</h3><p>Liderar la consultoría IT regional.</p></div>`;
    }
}

// --- 2. INTERACTIVIDAD SCROLL (Reveal y Active Menu) ---
// Aquí manejo dos cosas: que los elementos aparezcan al bajar (reveal) y que el menú marque dónde estoy parado
function handleScroll() {
    const sections = document.querySelectorAll('.fullscreen-section, .reveal-item');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = "";
    sections.forEach(s => {
        // Si el elemento entra en el campo de visión (menos de 150px del borde inferior), le clavo la clase active para que el CSS haga la magia
        const windowHeight = window.innerHeight;
        const sectionTop = s.getBoundingClientRect().top;
        if (sectionTop < windowHeight - 150) s.classList.add('active');

        // Registro el ID de la sección que estoy viendo para poder iluminar el link del header
        if(s.hasAttribute('id')) {
            const sTop = s.offsetTop;
            if (pageYOffset >= sTop - 150) current = s.getAttribute('id');
        }
    });

    // Recorro los links y le pongo la clase active solo al que coincide con la sección actual
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) link.classList.add('active');
    });
}

// --- 3. VALIDACIÓN DE FORMULARIO INTERACTIVA ---
// Armo un objeto con los campos y sus reglas de validación para no repetir código después
const form = document.getElementById('contact-form');
const fields = {
    nombre: { el: document.getElementById('nombre'), validate: (v) => v.length >= 3, msg: "Mínimo 3 caracteres" },
    servicio: { el: document.getElementById('servicio'), validate: (v) => v !== "", msg: "Seleccione una opción" },
    mensaje: { el: document.getElementById('mensaje'), validate: (v) => v.length >= 10, msg: "Mínimo 10 caracteres" }
};

// Esta función chequea si un campo cumple su regla; si no, le pone el borde rojo y muestra el mensaje de error
function validateField(fieldKey) {
    const field = fields[fieldKey];
    const isValid = field.validate(field.el.value);
    const errorEl = field.el.nextElementSibling;
    
    if (!isValid) {
        field.el.classList.add('error-input');
        errorEl.textContent = field.msg;
    } else {
        field.el.classList.remove('error-input');
        errorEl.textContent = "";
    }
    return isValid;
}

// Agrego un listener a cada input para que valide en tiempo real mientras el usuario escribe
Object.keys(fields).forEach(key => fields[key].el.addEventListener('input', () => validateField(key)));

// Manejo del envío: valido todo por última vez y si está OK, simulo el envío mostrando los datos en una tabla en consola
form.addEventListener('submit', (e) => {
    e.preventDefault();
    let formIsValid = true;
    
    Object.keys(fields).forEach(key => { if (!validateField(key)) formIsValid = false; });

    if (formIsValid) {
        const data = { n: fields.nombre.el.value, s: fields.servicio.el.value, m: fields.mensaje.el.value };
        console.group("%c Formulario Enviado", "color: #28a745; font-weight: bold;");
        console.table(data);
        console.groupEnd();
        
        document.getElementById('form-status').innerHTML = "¡Éxito! Revisa la consola.";
        document.getElementById('form-status').style.color = "#28a745";
        form.reset();
        setTimeout(() => document.getElementById('form-status').innerHTML = "", 3000);
    }
});

// --- INICIALIZACIÓN ---
// Cuando el DOM está listo, arranco todo: renderizado, posición del scroll y el listener para el modo oscuro
document.addEventListener('DOMContentLoaded', () => {
    init();
    handleScroll(); 
    window.addEventListener('scroll', handleScroll);
    document.getElementById('checkbox').addEventListener('change', (e) => {
        document.body.className = e.target.checked ? 'dark-mode' : 'light-mode';
    });
});