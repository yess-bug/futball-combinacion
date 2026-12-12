let version = prompt(
    "¿Qué versión del ciclo quieres probar?\n1 = do...while\n2 = while\n3 = for"
);

// ===== VERSIÓN 1: do...while =====
if (version === "1") {
    let decision;

    do {
        let tiro;

        do {
            tiro = prompt(
                "Elige dónde disparar:\n1 = Izquierda\n2 = Medio\n3 = Derecha"
            );
            if (tiro === null) break; // Permite salir si pulsa Cancelar
        } while (!["1", "2", "3"].includes(tiro));

        if (tiro === null) break;

        let numero = Math.floor(Math.random() * 3) + 1;

        if (Number(tiro) === numero) {
            alert("¡PERDISTE! El portero atajó tu disparo.");
        } else {
            alert("¡GANASTE! Metiste el gol.");
        }

        decision = prompt("¿Deseas continuar?\n1 = Sí\n2 = No");

        while (decision !== null && !["1", "2"].includes(decision)) {
            decision = prompt("Opción inválida.\n1 = Sí\n2 = No");
        }

    } while (decision === "1");
}

// ===== VERSIÓN 2: while =====
else if (version === "2") {
    let decision2 = "1";

    while (decision2 === "1") {
        let tiro;

        do {
            tiro = prompt(
                "Elige dónde disparar:\n1 = Izquierda\n2 = Medio\n3 = Derecha"
            );
            if (tiro === null) break;
        } while (!["1", "2", "3"].includes(tiro));

        if (tiro === null) break;

        let numero = Math.floor(Math.random() * 3) + 1;

        if (Number(tiro) === numero) {
            alert("¡PERDISTE! El portero atajó tu disparo.");
        } else {
            alert("¡GANASTE! Metiste el gol.");
        }

        decision2 = prompt("¿Deseas continuar?\n1 = Sí\n2 = No");

        while (decision2 !== null && !["1", "2"].includes(decision2)) {
            decision2 = prompt("Opción inválida.\n1 = Sí\n2 = No");
        }
    }
}

// ===== VERSIÓN 3: for =====
else if (version === "3") {
    for (let decision3 = "1"; decision3 === "1"; ) {
        let tiro;

        do {
            tiro = prompt(
                "Elige dónde disparar:\n1 = Izquierda\n2 = Medio\n3 = Derecha"
            );
            if (tiro === null) break;
        } while (!["1", "2", "3"].includes(tiro));

        if (tiro === null) break;

        let numero = Math.floor(Math.random() * 3) + 1;

        if (Number(tiro) === numero) {
            alert("¡PERDISTE! El portero atajó tu disparo.");
        } else {
            alert("¡GANASTE! Metiste el gol.");
        }

        decision3 = prompt("¿Deseas continuar?\n1 = Sí\n2 = No");

        while (decision3 !== null && !["1", "2"].includes(decision3)) {
            decision3 = prompt("Opción inválida.\n1 = Sí\n2 = No");
        }
    }
}

alert("Juego terminado.");
