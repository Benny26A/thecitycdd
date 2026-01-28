// Lista de pontos turísticos
const pontosTuristicos = [
  "Praça Central",
  "Igreja Matriz",
  "Paisagens rurais",
  "Serra ao redor da cidade",
  "Eventos culturais locais"
];

// Preenche a lista automaticamente
const lista = document.getElementById("lista-turismo");
pontosTuristicos.forEach(ponto => {
  const li = document.createElement("li");
  li.textContent = ponto;
  lista.appendChild(li);
});

// Galeria automática
const imagens = [
  "foto1.jpg",
  "foto2.jpeg",
  "foto3.jpg"
];

const galeria = document.getElementById("galeria-imagens");
imagens.forEach(img => {
  const imagem = document.createElement("img");
  imagem.src = img;
  imagem.style.width = "700px";
  imagem.style.margin = "10px";
  imagem.style.border = "2px solid #B76E79";
  galeria.appendChild(imagem);
});

// Curiosidades aleatórias
const curiosidades = [
  "Nesta cidade fazem piada de tudo.",
  "Tudo vira notícia, como a Band e a Record fazem.",
  "A cidade já teve outro nome.",
  "É plana mas tem uma serra perto.",
  "Há 30 anos de emancipação, de história só os moradores para dizer."
];

function mostrarCuriosidade() {
  const indice = Math.floor(Math.random() * curiosidades.length);
  document.getElementById("curiosidade-texto").textContent = curiosidades[indice];
}

