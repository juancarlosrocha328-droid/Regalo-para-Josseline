const canvas = document.getElementById("galaxy");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.z = 6;

const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Estrellas
const estrellas = new THREE.BufferGeometry();
const cantidad = 9000;
const posiciones = [];

for (let i = 0; i < cantidad; i++) {
  const radio = Math.random() * 8;
  const angulo = Math.random() * Math.PI * 2;
  const rama = i % 5;

  const x = Math.cos(angulo + rama) * radio;
  const y = (Math.random() - 0.5) * 2;
  const z = Math.sin(angulo + rama) * radio;

  posiciones.push(x, y, z);
}

estrellas.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(posiciones, 3)
);

const material = new THREE.PointsMaterial({
  color: 0xff4fd8,
  size: 0.025
});

const galaxia = new THREE.Points(estrellas, material);
scene.add(galaxia);

// Corazón 3D de partículas
const heartShape = new THREE.Shape();

heartShape.moveTo(0, 0.8);
heartShape.bezierCurveTo(0, 1.5, -1.5, 1.5, -1.5, 0.3);
heartShape.bezierCurveTo(-1.5, -1, 0, -1.5, 0, -2);
heartShape.bezierCurveTo(0, -1.5, 1.5, -1, 1.5, 0.3);
heartShape.bezierCurveTo(1.5, 1.5, 0, 1.5, 0, 0.8);

const puntos = heartShape.getPoints(200);
const heartGeometry = new THREE.BufferGeometry().setFromPoints(puntos);
const heartMaterial = new THREE.PointsMaterial({
  color: 0xff1493,
  size: 0.08
});

const heart = new THREE.Points(heartGeometry, heartMaterial);
heart.position.y = 1.5;
heart.scale.set(0.7, 0.7, 0.7);
scene.add(heart);

// Animación
function animar() {
  requestAnimationFrame(animar);

  galaxia.rotation.y += 0.002;
  galaxia.rotation.x += 0.0008;

  heart.rotation.z += 0.01;
  heart.scale.x = 0.7 + Math.sin(Date.now() * 0.004) * 0.05;
  heart.scale.y = 0.7 + Math.sin(Date.now() * 0.004) * 0.05;

  renderer.render(scene, camera);
}

animar();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Botón carta
const boton = document.getElementById("boton");
const carta = document.getElementById("carta");
const corazon = document.getElementById("corazon");

boton.addEventListener("click", mostrarCarta);
corazon.addEventListener("click", mostrarCarta);

function mostrarCarta() {
  carta.style.display = "block";
  boton.innerText = "Te amo ❤️";
}
// Textos al tocar fotos
const mensajes = [
  "Josseline, contigo mi mundo se siente más bonito 💖",
  "Tus ojos son mi galaxia favorita ✨",
  "Cada momento contigo vale más que mil estrellas 🌟",
  "Te amo, Josseline, más de lo que puedo explicar ❤️"
];

const fotos = document.querySelectorAll(".fotos img");


function mostrarMensaje(texto) {
  let caja = document.getElementById("mensaje-amor");

  if (!caja) {
    caja = document.createElement("div");
    caja.id = "mensaje-amor";
    document.body.appendChild(caja);
  }

  caja.innerText = texto;
  caja.classList.remove("mostrar");
  void caja.offsetWidth;
  caja.classList.add("mostrar");
}

function iluminarUniverso() {
  material.size = 0.055;
  material.color.set(0xff9be8);

  setTimeout(() => {
    material.size = 0.025;
    material.color.set(0xff4fd8);
  }, 2500);
}
const musica = document.getElementById("musica");

// Reproducir al tocar el botón
boton.addEventListener("click", () => {
    musica.play();
});

// También al tocar el corazón
corazon.addEventListener("click", () => {
    musica.play();
});
const audiosFotos = [
  new Audio("assets/audio1.mp3"),
  new Audio("assets/audio2.mp3"),
  new Audio("assets/audio3.mp3"),
  new Audio("assets/audio4.mp3")
];

fotos.forEach((foto, i) => {
  foto.addEventListener("click", () => {
    // Pausa todos los audios antes de reproducir otro
    audiosFotos.forEach(audio => {
      audio.pause();
      audio.currentTime = 0;
    });

    audiosFotos[i].play();
  });
});
const juego = document.getElementById("juego");
const preguntaTexto = document.getElementById("pregunta");
const opcionesCaja = document.getElementById("opciones");
const cerrarJuego = document.getElementById("cerrarJuego");

const preguntas = [
  {
    pregunta: "¿Quién es la niña más hermosa de mi universo?",
    opciones: ["Josseline", "Una estrella", "La luna"],
    correcta: 0,
    mensaje: "Correcto ❤️ Josseline, tú eres mi universo entero."
  },
  {
    pregunta: "¿Qué siento cuando veo tus fotos?",
    opciones: ["Nada", "Me enojo", "Me enamoro más"],
    correcta: 2,
    mensaje: "Exacto 💖 Cada foto tuya me hace quererte más."
  },
  {
    pregunta: "¿Qué lugar ocupas en mi corazón?",
    opciones: ["El primero", "El último", "Ninguno"],
    correcta: 0,
    mensaje: "Sí mi amor 💕 siempre ocupas el primer lugar."
  },
  {
    pregunta: "¿Cuánto te amo?",
    opciones: ["Poquito", "Más que a todo el universo", "Nada"],
    correcta: 1,
    mensaje: "Correcto 🌌 te amo más que a todo el universo."
  }
];

function abrirJuego(numero) {
  const p = preguntas[numero];

  juego.style.display = "flex";
  preguntaTexto.innerText = p.pregunta;
  opcionesCaja.innerHTML = "";

  p.opciones.forEach((opcion, i) => {
    const boton = document.createElement("button");
    boton.innerText = opcion;

    boton.addEventListener("click", () => {
      if (i === p.correcta) {
        mostrarMensaje(p.mensaje);
        iluminarUniverso();
        juego.style.display = "none";
      } else {
        mostrarMensaje("Casi 😭 intenta otra vez, mi amor");
      }
    });

    opcionesCaja.appendChild(boton);
  });
}

fotos.forEach((foto, i) => {
  foto.addEventListener("click", () => {
    abrirJuego(i);
  });
});

cerrarJuego.addEventListener("click", () => {
  juego.style.display = "none";
});
