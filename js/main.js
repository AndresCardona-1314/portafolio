// Variables fijas

const nombre = "Andrés Cardona";
const correo = "cardonagilandresfelipe@gmail.com";
const gitHub = "https://github.com/AndresCardona-1314";



// Variables cambiantes

let rol = "Full Stack Developer en Formación";
let ciudad = "Medellín, Antioquia";
let aniosPractica = 1;
let disponible = true;
let frase = "La vida de un crítico es sencilla en muchos aspectos";
let sitioWeb = null;


//tabla variables

const tablaVariables = [
  { Dato: "Nombre", Valor: nombre, "Tipo de dato": typeof nombre },
  { Dato: "Rol", Valor: rol, "Tipo de dato": typeof rol },
  { Dato: "Ciudad", Valor: ciudad, "Tipo de dato": typeof ciudad },
  { Dato: "Años de práctica", Valor: aniosPractica, "Tipo de dato": typeof aniosPractica, },
  { Dato: "Disponible", Valor: disponible, "Tipo de dato": typeof disponible },
  { Dato: "Correo", Valor: correo, "Tipo de dato": typeof correo },
  { Dato: "GitHub", Valor: gitHub, "Tipo de dato": typeof gitHub },
  { Dato: "Sitio web", Valor: sitioWeb, "Tipo de dato": `${typeof sitioWeb} (error histórico de JS; representa ausencia de valor)` },
  { Dato: "Frase", Valor: frase, "Tipo de dato": typeof frase },
];


// tarjeta de presentación

console.log(`
    Perfil profesional

    Nombre: ${nombre}
    Rol: ${rol}
    Ciudad: ${ciudad}
    Años de práctica: ${aniosPractica}
    Disponible: ${disponible ? "Sí" : "No"}
    Correo: ${correo}
    GitHub: ${gitHub}
    Sitio web: ${sitioWeb || "No disponible"}
    Frase: ${frase}
    `)


// Tipo de variables

console.log("Tabla tipo de datos");
console.table(tablaVariables);

