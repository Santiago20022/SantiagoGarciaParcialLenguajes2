// JavaScript principal para el tutorial

// Smooth scrolling para los enlaces
document.addEventListener('DOMContentLoaded', function() {
    console.log('Tutorial de JavaScript cargado correctamente');
    
    // Resaltar la página actual en el navbar
    highlightCurrentPage();
    
    // Agregar animaciones a las tarjetas
    addCardAnimations();
    
    // Inicializar ejemplos interactivos si existen
    initInteractiveExamples();
});

// Función para resaltar la página actual en el navbar
function highlightCurrentPage() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Función para agregar animaciones a las tarjetas
function addCardAnimations() {
    const cards = document.querySelectorAll('.feature-card');
    
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}

// Función para inicializar ejemplos interactivos
function initInteractiveExamples() {
    // Buscar todos los botones de "Ejecutar" en los ejemplos
    const runButtons = document.querySelectorAll('.run-example-btn');
    
    runButtons.forEach(button => {
        button.addEventListener('click', function() {
            const exampleId = this.getAttribute('data-example');
            runExample(exampleId);
        });
    });
}

// Función para ejecutar ejemplos de código
function runExample(exampleId) {
    const outputElement = document.getElementById(`output-${exampleId}`);
    
    if (!outputElement) return;
    
    try {
        switch(exampleId) {
            case 'variables-1':
                outputElement.innerHTML = executeVariablesExample1();
                break;
            case 'tipos-1':
                outputElement.innerHTML = executeTiposExample1();
                break;
            case 'operadores-1':
                outputElement.innerHTML = executeOperadoresExample1();
                break;
            case 'condicionales-1':
                outputElement.innerHTML = executeCondicionalesExample1();
                break;
            case 'ciclos-1':
                outputElement.innerHTML = executeCiclosExample1();
                break;
            case 'funciones-1':
                outputElement.innerHTML = executeFuncionesExample1();
                break;
            case 'arrays-1':
                outputElement.innerHTML = executeArraysExample1();
                break;
            case 'objetos-1':
                outputElement.innerHTML = executeObjetosExample1();
                break;
            default:
                outputElement.innerHTML = 'Ejemplo no encontrado';
        }
    } catch (error) {
        outputElement.innerHTML = `Error: ${error.message}`;
    }
}

// Ejemplos de ejecución para diferentes temas

function executeVariablesExample1() {
    let nombre = "Santiago";
    const edad = 20;
    var ciudad = "Bogotá";
    
    return `
        <strong>Resultados:</strong><br>
        nombre: ${nombre}<br>
        edad: ${edad}<br>
        ciudad: ${ciudad}
    `;
}

function executeTiposExample1() {
    let texto = "Hola";
    let numero = 42;
    let booleano = true;
    let arreglo = [1, 2, 3];
    let objeto = { nombre: "Juan" };
    
    return `
        <strong>Tipos de datos:</strong><br>
        typeof texto: ${typeof texto}<br>
        typeof numero: ${typeof numero}<br>
        typeof booleano: ${typeof booleano}<br>
        typeof arreglo: ${typeof arreglo}<br>
        typeof objeto: ${typeof objeto}
    `;
}

function executeOperadoresExample1() {
    let a = 10;
    let b = 5;
    
    return `
        <strong>Operaciones matemáticas:</strong><br>
        ${a} + ${b} = ${a + b}<br>
        ${a} - ${b} = ${a - b}<br>
        ${a} * ${b} = ${a * b}<br>
        ${a} / ${b} = ${a / b}<br>
        ${a} % ${b} = ${a % b}
    `;
}

function executeCondicionalesExample1() {
    let edad = 18;
    let resultado = "";
    
    if (edad >= 18) {
        resultado = "Eres mayor de edad";
    } else {
        resultado = "Eres menor de edad";
    }
    
    return `<strong>Resultado:</strong> ${resultado}`;
}

function executeCiclosExample1() {
    let resultado = "<strong>Números del 1 al 5:</strong><br>";
    
    for (let i = 1; i <= 5; i++) {
        resultado += `Iteración ${i}<br>`;
    }
    
    return resultado;
}

function executeFuncionesExample1() {
    function saludar(nombre) {
        return `¡Hola, ${nombre}!`;
    }
    
    return `<strong>Resultado:</strong> ${saludar("Santiago")}`;
}

function executeArraysExample1() {
    let numeros = [1, 2, 3, 4, 5];
    let suma = numeros.reduce((acc, num) => acc + num, 0);
    
    return `
        <strong>Array:</strong> [${numeros.join(', ')}]<br>
        <strong>Suma total:</strong> ${suma}
    `;
}

function executeObjetosExample1() {
    let persona = {
        nombre: "Santiago",
        edad: 20,
        ciudad: "Bogotá"
    };
    
    return `
        <strong>Objeto persona:</strong><br>
        Nombre: ${persona.nombre}<br>
        Edad: ${persona.edad}<br>
        Ciudad: ${persona.ciudad}
    `;
}

// Función para copiar código
function copyCode(buttonElement) {
    const codeBlock = buttonElement.parentElement.querySelector('pre');
    const code = codeBlock.textContent;
    
    navigator.clipboard.writeText(code).then(() => {
        buttonElement.textContent = '✓ Copiado';
        setTimeout(() => {
            buttonElement.textContent = '📋 Copiar';
        }, 2000);
    });
}

// Código simple sin animaciones
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página cargada');
});

