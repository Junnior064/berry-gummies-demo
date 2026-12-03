
const nombre = localStorage.getItem("berryNombre") || "Participante";

document.getElementById("saludoQuiz").textContent =
    `¡Hola, ${nombre}! Responde las 10 preguntas y consigue 8 correctas para ganar.`;

const preguntas = [
    {
        pregunta: "¿Cuál es la capital del Perú?",
        opciones: ["Arequipa", "Lima", "Cusco"],
        correcta: 1
    },
    {
        pregunta: "¿Cuántos días tiene una semana?",
        opciones: ["5", "7", "10"],
        correcta: 1
    },
    {
        pregunta: "¿Qué planeta es conocido como el planeta rojo?",
        opciones: ["Marte", "Venus", "Júpiter"],
        correcta: 0
    },
    {
        pregunta: "¿Cuánto es 5 + 5?",
        opciones: ["8", "10", "15"],
        correcta: 1
    },
    {
        pregunta: "¿Cuál es el océano más grande?",
        opciones: ["Atlántico", "Índico", "Pacífico"],
        correcta: 2
    },
    {
        pregunta: "¿Qué animal es conocido como el rey de la selva?",
        opciones: ["León", "Tigre", "Elefante"],
        correcta: 0
    },
    {
        pregunta: "¿Cuántos meses tiene un año?",
        opciones: ["10", "12", "14"],
        correcta: 1
    },
    {
        pregunta: "¿Cuál es el resultado de 3 × 4?",
        opciones: ["7", "12", "16"],
        correcta: 1
    },
    {
        pregunta: "¿De qué país es Machu Picchu?",
        opciones: ["Chile", "Perú", "Bolivia"],
        correcta: 1
    },
    {
        pregunta: "¿Qué necesitamos para respirar?",
        opciones: ["Oxígeno", "Helio", "Hidrógeno"],
        correcta: 0
    }
];

const contenedor = document.getElementById("preguntas");

preguntas.forEach((item, indice) => {
    const bloque = document.createElement("div");
    bloque.style.marginBottom = "20px";

    bloque.innerHTML = `
        <h3>${indice + 1}. ${item.pregunta}</h3>
        ${item.opciones.map((opcion, i) => `
            <label style="display:block; margin:8px 0;">
                <input type="radio" name="pregunta${indice}" value="${i}" required>
                ${opcion}
            </label>
        `).join("")}
    `;

    contenedor.appendChild(bloque);
});

document.getElementById("formQuiz").addEventListener("submit", function (e) {
    e.preventDefault();

    let puntaje = 0;

    preguntas.forEach((item, indice) => {
        const respuesta = document.querySelector(
            `input[name="pregunta${indice}"]:checked`
        );

        if (Number(respuesta.value) === item.correcta) {
            puntaje++;
        }
    });

    const resultado = document.getElementById("resultadoQuiz");

    if (puntaje >= 8) {
        resultado.textContent =
            `¡Felicidades, ${nombre}! Lograste ${puntaje}/10. ¡GANASTE UN PREMIO!`;
    } else {
        resultado.textContent =
            `Obtuviste ${puntaje}/10. Necesitas 8 correctas para ganar.`;
    }

    document.getElementById("formQuiz").querySelector("button").disabled = true;
});
