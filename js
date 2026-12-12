// ===== VERSIÓN 1: do...while (original) =====
let decision;

do {
    let tiro;

    do {
        tiro = prompt(
            "Elige dónde disparar:\n1 = Izquierda\n2 = Medio\n3 = Derecha"
        );
    } while (!["1", "2", "3"].includes(tiro));

    let numero = Math.floor(Math.random() * 3) + 1;

    if (Number(tiro) === numero) {
        alert("¡PERDISTE! El portero atajó tu disparo.");
    } else {
        alert("¡GANASTE! Metiste el gol.");
    }

    decision = prompt(
        "¿Deseas continuar?\n1 = Sí\n2 = No"
    );

    while (!["1", "2"].includes(decision)) {
        decision = prompt("Opción inválida.\n1 = Sí\n2 = No");
    }

} while (decision === "1");


// ===== VERSIÓN 2: while =====
let decision2 = "1";

while (decision2 === "1") {
    let tiro;

    do {
        tiro = prompt(
            "Elige dónde disparar:\n1 = Izquierda\n2 = Medio\n3 = Derecha"
        );
    } while (!["1", "2", "3"].includes(tiro));

    let numero = Math.floor(Math.random() * 3) + 1;

    if (Number(tiro) === numero) {
        alert("¡PERDISTE! El portero atajó tu disparo.");
    } else {
        alert("¡GANASTE! Metiste el gol.");
    }

    decision2 = prompt(
        "¿Deseas continuar?\n1 = Sí\n2 = No"
    );

    while (!["1", "2"].includes(decision2)) {
        decision2 = prompt("Opción inválida.\n1 = Sí\n2 = No");
    }
}


// ===== VERSIÓN 3: for =====
let decision3;

for (decision3 = "1"; decision3 === "1"; ) {
    let tiro;

    do {
        tiro = prompt(
            "Elige dónde disparar:\n1 = Izquierda\n2 = Medio\n3 = Derecha"
        );
    } while (!["1", "2", "3"].includes(tiro));

    let numero = Math.floor(Math.random() * 3) + 1;

    if (Number(tiro) === numero) {
        alert("¡PERDISTE! El portero atajó tu disparo.");
    } else {
        alert("¡GANASTE! Metiste el gol.");
    }

    decision3 = prompt(
        "¿Deseas continuar?\n1 = Sí\n2 = No"
    );

    while (!["1", "2"].includes(decision3)) {
        decision3 = prompt("Opción inválida.\n1 = Sí\n2 = No");
    }
}
