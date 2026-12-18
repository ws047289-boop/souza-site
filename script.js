const music = document.getElementById("music");
music.volume = 0.08;
const volume = document.getElementById("volume");

volume.addEventListener("input", () => {
    music.volume = volume.value / 100;
});
const button = document.getElementById("musicButton");
const musicCover = document.querySelector(".music-cover"); 
const musicPlatyer = document.querySelector(".music-player");
const progress = document.getElementById("progress");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");
const musicHint = document.getElementById("musicHint");
// Formatar tempo
function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);

    return min + ":" + String(sec).padStart(2, "0");
}

// Play e pausa
button.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicCover.classList.add("tocando");
            musicPlatyer.classList.add("tocando");
            button.textContent = "❚❚";
        } catch (error) {
            console.error("Erro ao tocar:", error);
        }
    } else {
        music.pause();
        button.textContent = "▶";
        musicCover.classList.remove("tocando");
        musicPlatyer.classList.remove("tocando");
    }
});

// Carregar duração
music.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(music.duration);
});

// Atualizar barra
music.addEventListener("timeupdate", () => {
    if (music.duration) {
        progress.value = (music.currentTime / music.duration) * 100;
        currentTime.textContent = formatTime(music.currentTime);
    }
});

// Permitir avançar e voltar na música
progress.addEventListener("input", () => {
    if (music.duration) {
        music.currentTime = (progress.value / 100) * music.duration;
    }
});
const telaEntrada = document.getElementById("telaEntrada");

telaEntrada.addEventListener("click", async () => {
    telaEntrada.classList.add("saindo");
    document.body.classList.add("entrou");

    try {
        await music.play();

        button.textContent = "❚❚";
        musicCover.classList.add("tocando");
        musicPlayer.classList.add("tocando");
        musicHint.style.display = "none";

    } catch (error) {
        console.error("Erro ao iniciar música:", error);
    }

    setTimeout(() => {
        telaEntrada.style.display = "none";
    }, 800);
});
const areaParticulas = document.getElementById("particulas");

for (let i = 0; i < 20; i++) {
    const particula = document.createElement("span");

    particula.classList.add("particula");

    particula.style.left = Math.random() * 100 + "%";
    particula.style.animationDuration = (5 + Math.random() * 8) + "s";
    particula.style.animationDelay = Math.random() * 8 + "s";

    const tamanho = 2 + Math.random() * 4;
    particula.style.width = tamanho + "px";
    particula.style.height = tamanho + "px";

    areaParticulas.appendChild(particula);
}
document.addEventListener("mousemove", (e) => {
    const particula = document.createElement("span");

    particula.classList.add("particula-mouse");

    particula.style.left = e.clientX + "px";
    particula.style.top = e.clientY + "px";

    document.body.appendChild(particula);

    setTimeout(() => {
        particula.remove();
    }, 700);
});
const cursor = document.getElementById("cursor-personalizado");

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});
function atualizarRelogio() {
    const relogio = document.getElementById("relogio");

    if (relogio) {
        relogio.textContent = new Date().toLocaleTimeString("pt-BR");
    }
}

atualizarRelogio();
setInterval(atualizarRelogio, 1000);