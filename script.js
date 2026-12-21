async function fetchChanges() {
    try {
        const responde = await fetch("https://script.google.com/macros/s/AKfycbzNEGcUIjFrG98mq_h7Xa1fph67BUxE9Tvcp83fqLm_Z8p1C_-1iYFqCii-Y21dciTi/exec");
        console.log("Ответ сервера:", responde.status);

        const tracks = await responde.json();
        console.log("Полученные треки:", tracks);

        renderTierList(tracks);
    } catch (error) {
        console.error("Ошибка:", error);
    }
}

function renderTierList(tracks) {

    const tiers = ["S", "A", "B", "C", "D"];

    tiers.forEach(tier => {
        document.getElementById("horisontal_" + tier)
            .querySelector(".contenido").innerHTML = "";
    });

    tracks.forEach(nota => {

        if (!tiers.includes(nota.value)) return;
        let newDiv = document.createElement("div");
        newDiv.classList.add("carta");
        let img = document.createElement("img");
        img.src = "img/" + nota.nombre + ".webp";
        img.onerror = function() {
        this.src = "img/Casa.webp";
};
        let label = document.createElement("label");
        label.textContent = nota.nombre;
        newDiv.appendChild(img);
        newDiv.appendChild(label);
        newDiv.id = "card_" + nota.nombre;
        document.getElementById("horisontal_" + nota.value)
            .querySelector(".contenido")
            .appendChild(newDiv);
    });
}

fetchChanges();
setInterval(fetchChanges, 3000);