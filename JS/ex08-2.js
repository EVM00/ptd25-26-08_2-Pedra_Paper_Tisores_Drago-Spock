let accio_input;
let array_accio_cpu = ["pedra", "paper", "tisores", "drago", "spock"];
let accio_cpu;
let container_cpu = document.getElementById("accio_cpu_img");
let container_input = document.getElementById("accio_triada_img");


text_empatar.style.display = "none";
text_tisores_paper.style.display = "none";
text_tisores_drago.style.display = "none";
text_paper_pedra.style.display = "none";
text_paper_spock.style.display = "none";
text_pedra_drago.style.display = "none";
text_pedra_tisores.style.display = "none";
text_drago_spock.style.display = "none";
text_drago_paper.style.display = "none";
text_spock_tisores.style.display = "none";
text_spock_pedra.style.display = "none";

let punts_cpu
let punts_input

function inicialitzar() {
    accio_input = "";
    accio_cpu = array_accio_cpu[Math.floor(Math.random() * array_accio_cpu.length)];
    container_cpu.src = "";
    container_input.src = "";

    text_empatar.style.display = "none";
    text_tisores_paper.style.display = "none";
    text_tisores_drago.style.display = "none";
    text_paper_pedra.style.display = "none";
    text_paper_spock.style.display = "none";
    text_pedra_drago.style.display = "none";
    text_pedra_tisores.style.display = "none";
    text_drago_spock.style.display = "none";
    text_drago_paper.style.display = "none";
    text_spock_tisores.style.display = "none";
    text_spock_pedra.style.display = "none";

    punts_cpu = 0
    punts_input = 0

    document.getElementById("text_punts_input").innerText = "PUNTS: " + punts_input;
    document.getElementById("text_punts_cpu").innerText = "PUNTS: " + punts_cpu;
}

function pedra() {
    accio_input = "pedra";
    accio_cpu = array_accio_cpu[Math.floor(Math.random() * array_accio_cpu.length)];

    container_cpu.src = "";
    container_input.src = "";

    text_empatar.style.display = "none";
    text_tisores_paper.style.display = "none";
    text_tisores_drago.style.display = "none";
    text_paper_pedra.style.display = "none";
    text_paper_spock.style.display = "none";
    text_pedra_drago.style.display = "none";
    text_pedra_tisores.style.display = "none";
    text_drago_spock.style.display = "none";
    text_drago_paper.style.display = "none";
    text_spock_tisores.style.display = "none";
    text_spock_pedra.style.display = "none";

    dibuixar_output();

    // esperar 0.5 segons abans de mostrar els punts
    setTimeout(function() {
        if (accio_input == accio_cpu) {
            text_empatar.style.display = "block";
        } else if (accio_cpu == "paper") {
            text_paper_pedra.style.display = "block";
            punts_cpu++;
        } else if (accio_cpu == "tisores") {
             text_pedra_tisores.style.display = "block";
             punts_input++;
        } else if (accio_cpu == "drago") {
            text_pedra_drago.style.display = "block";
            punts_input++;
        } else if (accio_cpu == "spock") {
            text_spock_pedra.style.display = "block";
            punts_cpu++;
        }

        document.getElementById("text_punts_input").innerText = "PUNTS: " + punts_input;
        document.getElementById("text_punts_cpu").innerText = "PUNTS: " + punts_cpu;
        dibuixar_cpu();
    }, 500);
}

function paper() {
    accio_input = "paper";
    accio_cpu = array_accio_cpu[Math.floor(Math.random() * array_accio_cpu.length)];

    container_cpu.src = "";
    container_input.src = "";

    text_empatar.style.display = "none";
    text_tisores_paper.style.display = "none";
    text_tisores_drago.style.display = "none";
    text_paper_pedra.style.display = "none";
    text_paper_spock.style.display = "none";
    text_pedra_drago.style.display = "none";
    text_pedra_tisores.style.display = "none";
    text_drago_spock.style.display = "none";
    text_drago_paper.style.display = "none";
    text_spock_tisores.style.display = "none";
    text_spock_pedra.style.display = "none";

    dibuixar_output();
    
    setTimeout(function() {
        if (accio_input == accio_cpu) {
            text_empatar.style.display = "block";
        } else if (accio_cpu == "tisores") {
            text_tisores_paper.style.display = "block";
            punts_cpu++;
        } else if (accio_cpu == "pedra") {
            text_paper_pedra.style.display = "block";
            punts_input++;
        } else if (accio_cpu == "drago") {
            text_drago_paper.style.display = "block";
            punts_cpu++;
        } else if (accio_cpu == "spock") {
            text_paper_spock.style.display = "block";
            punts_input++;
        }

        document.getElementById("text_punts_input").innerText = "PUNTS: " + punts_input;
        document.getElementById("text_punts_cpu").innerText = "PUNTS: " + punts_cpu;
        dibuixar_cpu();
    }, 500);
}

function tisores() {
    accio_input = "tisores";
    accio_cpu = array_accio_cpu[Math.floor(Math.random() * array_accio_cpu.length)];

    container_cpu.src = "";
    container_input.src = "";

    text_empatar.style.display = "none";
    text_tisores_paper.style.display = "none";
    text_tisores_drago.style.display = "none";
    text_paper_pedra.style.display = "none";
    text_paper_spock.style.display = "none";
    text_pedra_drago.style.display = "none";
    text_pedra_tisores.style.display = "none";
    text_drago_spock.style.display = "none";
    text_drago_paper.style.display = "none";
    text_spock_tisores.style.display = "none";
    text_spock_pedra.style.display = "none";

    dibuixar_output();

    setTimeout(function() {
        if (accio_input == accio_cpu) {
            text_empatar.style.display = "block";
        } else if (accio_cpu == "pedra") {
            text_pedra_tisores.style.display = "block";
            punts_cpu++;
        } else if (accio_cpu == "paper") {
            text_tisores_paper.style.display = "block";
             punts_input++;
        } else if (accio_cpu == "drago") {
            text_tisores_drago.style.display = "block";
            punts_input++;
        } else if (accio_cpu == "spock") {
            text_spock_tisores.style.display = "block";
            punts_cpu++;
        }

        document.getElementById("text_punts_input").innerText = "PUNTS: " + punts_input;
        document.getElementById("text_punts_cpu").innerText = "PUNTS: " + punts_cpu;
        dibuixar_cpu();
    }, 500);
}

function drago() {
    accio_input = "drago";
    accio_cpu = array_accio_cpu[Math.floor(Math.random() * array_accio_cpu.length)];

    container_cpu.src = "";
    container_input.src = "";

    text_empatar.style.display = "none";
    text_tisores_paper.style.display = "none";
    text_tisores_drago.style.display = "none";
    text_paper_pedra.style.display = "none";
    text_paper_spock.style.display = "none";
    text_pedra_drago.style.display = "none";
    text_pedra_tisores.style.display = "none";
    text_drago_spock.style.display = "none";
    text_drago_paper.style.display = "none";
    text_spock_tisores.style.display = "none";
    text_spock_pedra.style.display = "none";

    dibuixar_output();

    setTimeout(function() {
        if (accio_input == accio_cpu) {
            text_empatar.style.display = "block";
        } else if (accio_cpu == "tisores") {
            text_tisores_drago.style.display = "block";
            punts_cpu++;
        } else if (accio_cpu == "pedra") {
            text_pedra_drago.style.display = "block";
            punts_cpu++;
        } else if (accio_cpu == "paper") {
            text_drago_paper.style.display = "block";
            punts_input++;
        } else if (accio_cpu == "spock") {
            text_drago_spock.style.display = "block";
            punts_input++;
        }

        document.getElementById("text_punts_input").innerText = "PUNTS: " + punts_input;
        document.getElementById("text_punts_cpu").innerText = "PUNTS: " + punts_cpu;
        dibuixar_cpu();
    }, 500);
}

function spock() {
    accio_input = "spock";
    accio_cpu = array_accio_cpu[Math.floor(Math.random() * array_accio_cpu.length)];

    container_cpu.src = "";
    container_input.src = "";

    text_empatar.style.display = "none";
    text_tisores_paper.style.display = "none";
    text_tisores_drago.style.display = "none";
    text_paper_pedra.style.display = "none";
    text_paper_spock.style.display = "none";
    text_pedra_drago.style.display = "none";
    text_pedra_tisores.style.display = "none";
    text_drago_spock.style.display = "none";
    text_drago_paper.style.display = "none";
    text_spock_tisores.style.display = "none";
    text_spock_pedra.style.display = "none";

    dibuixar_output();

    setTimeout(function() {
        if (accio_input == accio_cpu) {
            text_empatar.style.display = "block";
        } else if (accio_cpu == "tisores") {
            text_spock_tisores.style.display = "block";
            punts_input++;
        } else if (accio_cpu == "pedra") {
            text_spock_pedra.style.display = "block";
            punts_input++;
        } else if (accio_cpu == "paper") {
            text_paper_spock.style.display = "block";
            punts_cpu++;
        } else if (accio_cpu == "drago") {
            text_drago_spock.style.display = "block";
            punts_cpu++;
        }

        document.getElementById("text_punts_input").innerText = "PUNTS: " + punts_input;
        document.getElementById("text_punts_cpu").innerText = "PUNTS: " + punts_cpu;
        dibuixar_cpu();
    }, 500);
}

function dibuixar_cpu () {
    switch (accio_cpu) {
        case "pedra":
            container_cpu.src = "./IMG/pedra.jpg";
            break;
        case "paper":
            container_cpu.src = "./IMG/paper.jpg";
            break;
        case "tisores":
            container_cpu.src = "./IMG/tisores.jpg";
            break;
        case "drago":
            container_cpu.src = "./IMG/drago.jpg";
            break;
        case "spock":
            container_cpu.src = "./IMG/spock.jpg";
            break;
        default:
            container_cpu.src = "";
            break;
    }
}

function dibuixar_output () {
    switch (accio_input) {
        case "pedra":
            container_input.src = "./IMG/pedra.jpg";
            break;
        case "paper":
            container_input.src = "./IMG/paper.jpg";
            break;
        case "tisores":
            container_input.src = "./IMG/tisores.jpg";
            break;
        case "drago":
            container_input.src = "./IMG/drago.jpg";
            break;
        case "spock":
            container_input.src = "./IMG/spock.jpg";
            break;
        default:
            container_input.src = "";
            break;
    }
}