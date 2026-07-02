/*===== MOSTRAR Y OCULTAR MENÚ MÓVIL =====*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close');

if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu');
    });
}

if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu');
    });
}

/* Ocultar menú al hacer click en un enlace */
const navLink = document.querySelectorAll('.nav__link');

function linkAction(){
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.remove('show-menu');
}
navLink.forEach(n => n.addEventListener('click', linkAction));


/*===== CAMBIAR ESTADO ACTIVO AL HACER SCROLL =====*/
const sections = document.querySelectorAll('section[id]');

function scrollActive(){
    const scrollY = window.pageYOffset;

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttribute('id');

        const targetLink = document.querySelector('.nav__menu a[href*=' + sectionId + ']');
        if(targetLink) {
            if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
                targetLink.classList.add('active-link');
            }else{
                targetLink.classList.remove('active-link');
            }
        }
    });
}
window.addEventListener('scroll', scrollActive);


/*===== LÓGICA DE LA GALERÍA CON LIGHTBOX =====*/
// Mapeado de los archivos exactos subidos
const images = ["imagen.jpg", "imagen.jpg", "imagen.png"]; 
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

function openLightbox(index) {
    if(lightbox && lightboxImg) {
        lightbox.style.display = 'flex';
        lightboxImg.src = images[index];
    }
}

function closeLightbox() {
    if(lightbox) {
        lightbox.style.display = 'none';
    }
}

// Cerrar lightbox si hacen click fuera del contenedor de la imagen
if(lightbox) {
    lightbox.addEventListener('click', (e) => {
        if(e.target === lightbox || e.target.classList.contains('lightbox__close')) {
            closeLightbox();
        }
    });
}


/*===== LÓGICA DEL FORMULARIO / INTEGRACIÓN WHATSAPP =====*/
const bookingForm = document.getElementById('booking-form');

if(bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Captura de datos ingresados
        const name = document.getElementById('form-name').value;
        const date = document.getElementById('form-date').value;
        const packageType = document.getElementById('form-package').value;
        const message = document.getElementById('form-message').value;
        
        // CONFIGURACIÓN: Reemplaza con tu teléfono real (código de país sin el signo +)
        const phoneNumber = "523322961969"; 
        
        // Crear plantilla codificada para WhatsApp web y app móvil
        const text = `¡Hola! Me interesa cotizar una fecha en *Terraza Cesar Omar*:%0A%0A` +
                     `*Nombre:* ${name}%0A` +
                     `*Fecha requerida:* ${date}%0A` +
                     `*Paquete seleccionado:* Paquete ${packageType}%0A` +
                     `*Notas o dudas:* ${message}`;
        
        // Redirección directa al chat con los datos formateados
        window.open(`https://api.whatsapp.com/send?phone=${phoneNumber}&text=${text}`, '_blank');
    });
}