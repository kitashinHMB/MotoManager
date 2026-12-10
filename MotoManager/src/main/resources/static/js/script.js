const registerButton = document.getElementById("registerButton");
const motorcycleForm = document.getElementById("motorcycleForm");

registerButton.addEventListener("click", () => {
    motorcycleForm.hidden = false;
});

fetch("/api/motorcycles")
    .then(response => response.json())
    .then(data => {
        const motorcycleList =
            document.getElementById("motorcycleList");

        if (data.length > 0) {
            motorcycleList.textContent = "";

            data.forEach(motorcycle => {
                const card = document.createElement("div");
                card.className = "motorcycle-card";

                const name = document.createElement("h4");
                name.textContent = motorcycle.name;

                const detail = document.createElement("p");
                detail.textContent = `${motorcycle.manufacturer} / ${motorcycle.year}年式`;

                const mileage = document.createElement("p");
                mileage.textContent = `${motorcycle.mileage.toLocaleString()} km`;

                card.appendChild(name);
                card.appendChild(detail);
                card.appendChild(mileage);

                motorcycleList.appendChild(card);
            });
        }
    });

