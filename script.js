
// ALTURA CONSTRUCTORA

console.log("ALTURA: página web iniciada correctamente");

// ELEMENTOS DEL MENÚ
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// ABRIR Y CERRAR EL MENÚ
menuToggle.addEventListener("click", function() {

    navMenu.classList.toggle("active");

    const estaAbierto = navMenu.classList.contains("active");

    menuToggle.textContent = estaAbierto ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", estaAbierto);
    menuToggle.setAttribute(
        "aria-label",
        estaAbierto ? "Cerrar menú" : "Abrir menú"
    );

});

// CERRAR EL MENÚ AL SELECCIONAR UNA SECCIÓN
const enlaces = document.querySelectorAll(".nav a");

enlaces.forEach(enlace => {

    enlace.addEventListener("click", function() {

        navMenu.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");

        console.log("Navegando a: " + enlace.textContent);

    });

});
// FORMULARIO DE CONTACTO DE ALTURA

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Obtener los datos del formulario
    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const proyecto = document.getElementById("proyecto").value;
    const mensaje = document.getElementById("mensaje").value;

    // Número de WhatsApp de ALTURA
    const telefonoEmpresa = "525667516969";

    // Crear el mensaje
    const texto = `
¡Nueva solicitud para ALTURA!

Nombre: ${nombre}
Correo: ${correo}
Tipo de proyecto: ${proyecto}

Descripción:
${mensaje}
    `;

    // Preparar enlace de WhatsApp
    const enlace = "https://wa.me/" + telefonoEmpresa +
                   "?text=" + encodeURIComponent(texto);

    // Abrir WhatsApp
    window.open(enlace, "_blank");

});

// =================================
// CONTADORES ANIMADOS DE ALTURA
// =================================

const numeros = document.querySelectorAll(".stat-number");

const observer = new IntersectionObserver((entradas) => {

    entradas.forEach(entrada => {

        if (entrada.isIntersecting) {

            const elemento = entrada.target;
            const objetivo = Number(elemento.dataset.target);

            let actual = 0;

            const duracion = 1800;
            const incremento = objetivo / (duracion / 20);

            const contador = setInterval(() => {

                actual += incremento;

                if (actual >= objetivo) {
                    actual = objetivo;
                    clearInterval(contador);
                }

                elemento.textContent = Math.floor(actual);

            }, 20);

            observer.unobserve(elemento);

        }

    });

}, {
    threshold: 0.5
});

numeros.forEach(numero => {
    observer.observe(numero);
});
