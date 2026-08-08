let reseñas1 = [
    { nombre: "CoreHunter", estrellas: "⭐⭐⭐⭐⭐", comentario: "¡Excelente hardware y atención!" },
    { nombre: "ShadowCore", estrellas: "⭐⭐⭐⭐", comentario: "Muy buena experiencia, volveré." },
    { nombre: "TechMaster", estrellas: "⭐⭐⭐⭐⭐", comentario: "Todo perfecto, envío rápido." },
    { nombre: "NeoCore", estrellas: "⭐⭐⭐⭐", comentario: "Hardware top, diseño futurista increíble." }
];


let reseñas2 = [
    { nombre: "VRVoyager", estrellas: "⭐⭐⭐⭐⭐", comentario: "¡La mejor experiencia comprando hardware gamer!" },
    { nombre: "CyberPilot", estrellas: "⭐⭐⭐⭐", comentario: "Buena calidad, atención ok." },
    { nombre: "NeonGamer", estrellas: "⭐⭐⭐⭐⭐", comentario: "Todo impecable, me encantó la tienda." },
    { nombre: "PixelRider", estrellas: "⭐⭐⭐⭐", comentario: "Hardware potente, envío rápido." }
];


let reseñas3 = [
    { nombre: "CapsLockKing", estrellas: "⭐⭐⭐⭐", comentario: "Excelente calidad, aunque los envíos podrían ser más rápidos." },
    { nombre: "KeyMaster", estrellas: "⭐⭐⭐⭐⭐", comentario: "Muy buena atención y producto." },
    { nombre: "PixelLord", estrellas: "⭐⭐⭐⭐", comentario: "Bien, pero la caja llegó con un pequeño detalle." },
    { nombre: "CyberNinja", estrellas: "⭐⭐⭐⭐⭐", comentario: "Producto excelente, volveré a comprar." }

];

let idx1 = 0;
let idx2 = 0;
let idx3 = 0;

function actReseña(reseñas, idx, cajaId) {
    let caja = document.querySelector("#" + cajaId + " .contenido-reseña");
    let r = reseñas[idx];
    caja.innerHTML = "<h3 class='r_color'>" + r.nombre + "</h3>" +
        "<p class='r_color'>" + r.estrellas + "</p>" +
        "<p class='r_color'>" + r.comentario + "</p>";

}


actReseña(reseñas1, idx1, "cj1_sect3");
actReseña(reseñas2, idx2, "cj2_sect3");
actReseña(reseñas3, idx3, "cj3_sect3");


document.getElementById("next1").addEventListener("click", () => {
    idx1 = (idx1 + 1) % reseñas1.length;
    actReseña(reseñas1, idx1, "cj1_sect3");
});

document.getElementById("next2").addEventListener("click", () => {
    idx2 = (idx2 + 1) % reseñas2.length;
    actReseña(reseñas2, idx2, "cj2_sect3");
});

document.getElementById("next3").addEventListener("click", () => {
    idx3 = (idx3 + 1) % reseñas3.length;
    actReseña(reseñas3, idx3, "cj3_sect3");
});