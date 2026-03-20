// Estructuras de datos requeridas
const skillsArray = ["HTML", "CSS", "JavaScript", "UX/UI"];
const uniqueVisits = new Set();
const visitCount = new Map();

// Selecciona todas las secciones
const allSections = document.querySelectorAll("section[id]");

// Detecta la sección visible al hacer scroll
window.addEventListener("scroll", () => {

    allSections.forEach(section => {

        const top = window.scrollY;
        const offset = section.offsetTop - 100;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        // Verifica si el usuario está dentro de la sección
        if (top >= offset && top < offset + height) {

            // Guarda la sección visitada
            uniqueVisits.add(id);

            // Cuenta las visitas por sección
            if (visitCount.has(id)) {
                visitCount.set(id, visitCount.get(id) + 1);
            } else {
                visitCount.set(id, 1);
            }

            // Mensaje según sección (switch requerido)
            switch (id) {
                case "home":
                case "about":
                case "skills":
                case "work":
                case "contact":
                    console.log("Entraste a:", id);
                    break;
            }

            // Bucle while requerido
            let i = 0;
            while (i < 1) {
                console.log("Contando visita...");
                i++;
            }
        }

    });

});


// Evento del botón de contacto
const contactBtn = document.querySelector(".contact__button");

if (contactBtn) {
    contactBtn.addEventListener("click", () => {

        alert("Mensaje enviado correctamente 🚀");

        // Muestra datos en consola
        console.log("Visitas por sección:", visitCount);
        console.log("Secciones únicas visitadas:", uniqueVisits);
    });
}

// Mensaje cuando el usuario interactúa mucho
window.addEventListener("click", () => {

    if (uniqueVisits.size >= 3) {
        console.log("Ya exploraste bastante la página 😎");
    }
    

});/*===== SCROLL REVEAL ANIMATION =====*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,
//     reset: true
});

sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text',{}); 
sr.reveal('.home__img, .about__subtitle, .about__text, .skills__img',{delay: 400}); 
sr.reveal('.home__social-icon',{ interval: 200}); 
sr.reveal('.skills__data, .work__img, .contact__input',{interval: 200}); 