document.addEventListener("DOMContentLoaded", () => {

let paso = 0;

const sobre = document.getElementById("sobre");
const flor = document.getElementById("flor");
const hoja = document.getElementById("cartaTexto");
const cielo = document.querySelector(".cielo");
const texto = document.getElementById("texto");

/* 🌠 estrellas suaves */
for (let i = 0; i < 25; i++) {
  let e = document.createElement("span");
  e.classList.add("estrella");

  e.style.top = Math.random()*100+"%";
  e.style.left = (Math.random()*100 + 50) + "%"; // salen de derecha

  e.style.animationDuration = (4 + Math.random()*3) + "s";
  e.style.animationDelay = Math.random()*5 + "s";

  cielo.appendChild(e);
}

/* ✨ brillo */
for (let i = 0; i < 50; i++) {
  let b = document.createElement("span");
  b.classList.add("brillo");
  b.style.top = Math.random()*100+"%";
  b.style.left = Math.random()*100+"%";
  cielo.appendChild(b);
}

/* 💌 abrir */
sobre.addEventListener("click", () => {
  if (paso === 0) {
    sobre.classList.add("abierto");

    setTimeout(() => {
      flor.classList.add("visible");
    }, 800);

    paso = 1;
  }
});

/* 🌼 flor */
flor.addEventListener("click", (e) => {
  e.stopPropagation();

  if (paso === 1) {
    flor.classList.add("caer");

    setTimeout(() => {
      hoja.classList.add("mostrar");
      escribir();
    }, 800);

    paso = 2;
  }
});

/* ✍️ texto */
function escribir(){
  let mensaje = `Para ti 💖

Eres la chica más increíble que pude haber conocido.
No seremos una pareja perfecta, pero hey… nadie es perfecto, amor.

Estuve pensando mucho y viendo durante estas semanas que sí quiero…
sí quiero que seas tú.

Durante mucho tiempo viéndote tal como eres, así te sigo amando.
Incluso con ese carácter, con todo, te sigo amando amor mío.

Mi Maelle, mi piu, futura esposa, la futura madre de mis hijos…
quiero pasar el resto de mi vida contigo.

No quiero a nadie más que no seas tú.
No me importa cómo cambies, igual te sigo amando, mi love.

Atte: tu novio Antony 💕`;

  texto.innerHTML = "";

  let i = 0;

  function t(){
    if(i < mensaje.length){
      texto.innerHTML += mensaje[i] === "\n" ? "<br>" : mensaje[i];
      i++;
      setTimeout(t, 35);
    }
  }
  t();
}

/* 💖 corazones */
setInterval(()=>{
  let c = document.createElement("div");
  c.classList.add("corazon");
  c.innerHTML = "💖";
  c.style.left = Math.random()*100+"%";
  c.style.bottom = "0";
  document.body.appendChild(c);

  setTimeout(()=> c.remove(),5000);
},500);

});