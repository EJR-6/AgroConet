document.querySelectorAll("video").forEach(v => {
  v.removeAttribute("controls");
  v.setAttribute("playsinline", "");
  v.setAttribute("muted", "true");
  v.setAttribute("autoplay", "true");
});


// ===============================
// 🎥 Control del video en el Hero
// ===============================
document.addEventListener("DOMContentLoaded", function () {
    const video = document.getElementById("heroVideo");
    if (video) {
        video.playbackRate = 0.5; // 0.5 = la mitad de la velocidad normal
    }
});

// ===============================
// 🖱️ Carrusel arrastrable de testimonios
// ===============================
const carousel = document.querySelector('.testimonial-carousel');
if (carousel) {
    let isDown = false;
    let startX;
    let scrollLeft;

    carousel.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - carousel.offsetLeft;
        scrollLeft = carousel.scrollLeft;
    });

    carousel.addEventListener('mouseleave', () => {
        isDown = false;
    });

    carousel.addEventListener('mouseup', () => {
        isDown = false;
    });

    carousel.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - carousel.offsetLeft;
        const walk = (x - startX) * 2;
        carousel.scrollLeft = scrollLeft - walk;
    });
}

// ===============================
// 🔄 Carrusel automático de testimonios
// ===============================
let testimonios = document.querySelectorAll('.testimonio');
let testimonioIndex = 0;

function mostrarTestimonio() {
    if (testimonios.length === 0) return;
    testimonios.forEach((t, i) => {
        t.classList.remove('activo');
        if (i === testimonioIndex) t.classList.add('activo');
    });
    testimonioIndex = (testimonioIndex + 1) % testimonios.length;
}
setInterval(mostrarTestimonio, 4000);

// ===============================
// 🖼️ Carrusel de imágenes dentro de cada tarjeta
// ===============================
document.querySelectorAll('.card').forEach(card => {
    const slide = card.querySelector('.carousel-slide');
    if (!slide) return; // seguridad si alguna card no tiene carrusel

    const images = slide.querySelectorAll('img');
    const prev = card.querySelector('.prev');
    const next = card.querySelector('.next');
    let index = 0;

    function updateSlide() {
        slide.style.transform = `translateX(-${index * 100}%)`;
    }

    if (prev) {
        prev.addEventListener('click', () => {
            index = (index - 1 + images.length) % images.length;
            updateSlide();
        });
    }

    if (next) {
        next.addEventListener('click', () => {
            index = (index + 1) % images.length;
            updateSlide();
        });
    }
});








document.addEventListener("DOMContentLoaded", () => {
  const videoA = document.getElementById("videoA");
  const videoB = document.getElementById("videoB");

  const totalVideos = 6;
  const videos = Array.from({ length: totalVideos }, (_, i) => `videos/portada${i+1}.mp4`);

  let index = 0;           // índice actual
  let usandoA = true;      // ¿cuál video está activo?

  function cambiarVideo() {
    // Calcular siguiente índice
    const nextIndex = (index + 1) % videos.length;

    // Definir cuál es el video activo y cuál el inactivo
    const activo = usandoA ? videoA : videoB;
    const inactivo = usandoA ? videoB : videoA;

    // Configurar el siguiente video en el inactivo
    inactivo.src = videos[nextIndex];
    inactivo.load();
    inactivo.play();

    // Fade in del nuevo e fade out del viejo
    inactivo.style.transition = "opacity 0.4s ease-in-out";
    activo.style.transition = "opacity 0.4s ease-in-out";

    inactivo.style.opacity = 1;
    activo.style.opacity = 0;

    // Actualizar controladores
    index = nextIndex;
    usandoA = !usandoA; // alternamos entre A y B
  }

  // Cambiar cada 12 segundos
  setInterval(cambiarVideo, 8000);
});

// document.addEventListener("DOMContentLoaded", () => {
//   const heroVideo = document.getElementById("heroVideo");

//   // Lista de videos
//   const videos = [
//     "videos/portada1.mp4",
//     "videos/portada2.mp4",
//     "videos/portada3.mp4",
//     "videos/portada4.mp4",
//     "videos/portada5.mp4",
//     "videos/portada6.mp4",
//     "videos/portada7.mp4",
//   ];

//   let index = 0;

//   function cambiarVideo() {
//     index = (index + 1) % videos.length; // siguiente video
//     heroVideo.src = videos[index];       // cambia la fuente
//     heroVideo.play();                    // reproduce automáticamente
//   }

//   // Cambiar cada 12 segundos (puedes ajustar este tiempo)
//   setInterval(cambiarVideo, 12000);
// });





document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".whatsapp-card-btn");

  buttons.forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();

      const card = button.closest(".card");
      if (!card) return;

      // Capturamos datos del producto
      const productName = card.querySelector("h3")?.textContent.trim() || "Producto sin nombre";
      const price = card.querySelector("p")?.textContent.trim() || "Precio no disponible";
      const location = [...card.querySelectorAll("p")].find(p => p.textContent.toLowerCase().includes("procedencia"))?.textContent.split(":")[1]?.trim() || "Ubicación no especificada";
      const image = card.querySelector("img")?.src || "";

      // URL actual del sitio para enlazar la tarjeta
      const currentURL = window.location.href;

      // Mensaje formateado estilo marketplace
      const message = 
        `¡Hola! Estoy interesado en este producto:\n\n` +
        `*${productName}*\n` +
        `${price}\n` +
        `Procedencia: ${location}\n\n` +
        `📎 Enlace: ${currentURL}\n` +
        (image ? `🖼 Imagen: ${image}` : "");

      // Número de WhatsApp
      const phoneNumber = "573002003328";
      const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

      window.open(whatsappURL, "_blank");
    });
  });
});