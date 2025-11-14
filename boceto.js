document.addEventListener("DOMContentLoaded", () => {
  const texto = document.getElementById("text");
  const imagen = document.getElementById("mood-image");
  const contenedor = document.getElementById("mood-container");
  const cuerpo = document.body;

  const emociones = {

    feliz: {
      texto: "¡AYYY QUE BIEN!!!!",
      img: "IMGG/happy.jpg",
      clase: "happy"
    },
    triste: {
      texto: "QUIERO LLORAR...",
      img: "IMGG/sad.jpg",
      clase: "sad"
    },
    enfadado: {
      texto: "QUE ME DEJES!",
      img: "IMGG/angry.jpg",
      clase: "angry"
    },
    preocupado: {
      texto: "¡QUE ASCO!!!.",
      img: "IMGG/ASCO.jpg",
      clase: "worried"
    },
    tranquilo: {
      texto: "MEH....",
      img: "IMGG/NEUTRO.jpg",
      clase: "chill"
    },
    
  };

  function cambiarEmocion(emocion) {
    const seleccionada = emociones[emocion];
    
    imagen.classList.add("fade");

    setTimeout(() => {
      texto.textContent = seleccionada.texto;
      imagen.src = seleccionada.img;
      contenedor.className = seleccionada.clase;
      cuerpo.className = seleccionada.clase;
      imagen.classList.remove("fade");

      // 🔥 --- CANVIAR COLOR DE TOTS ELS BOTONS SEGONS L’EMOCIÓ ---
      const color = getComputedStyle(document.body).backgroundImage;
      document.querySelectorAll("button").forEach(btn => {
        btn.style.backgroundImage = color;
        btn.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)";
      });
      // -----------------------------------------------------------

      localStorage.setItem("emocionActual", emocion);
    }, 400);
  }

  document.getElementById("happy").addEventListener("click", () => cambiarEmocion("feliz"));
  document.getElementById("sad").addEventListener("click", () => cambiarEmocion("triste"));
  document.getElementById("angry").addEventListener("click", () => cambiarEmocion("enfadado"));
  document.getElementById("worried").addEventListener("click", () => cambiarEmocion("preocupado"));
  document.getElementById("chill").addEventListener("click", () => cambiarEmocion("tranquilo"));
  document.getElementById("reset").addEventListener("click", () => cambiarEmocion("neutral"));

  const emocionGuardada = localStorage.getItem("emocionActual") || "neutral";
  cambiarEmocion(emocionGuardada);
});
