const registerButton = document.getElementById("registerButton");
const motorcycleForm = document.getElementById("motorcycleForm");

registerButton.addEventListener("click", () => {
    motorcycleForm.hidden = false;
});

motorcycleForm.addEventListener("submit", event => {
    event.preventDefault();

    const motorcycle = {
        name: document.getElementById("name").value,
        manufacturer: document.getElementById("manufacturer").value,
        year: Number(document.getElementById("year").value),
        mileage: Number(document.getElementById("mileage").value)
    };

    fetch("/api/motorcycles", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(motorcycle)
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("登録に失敗しました");
            }

            alert("バイクを登録しました！");
            location.reload();
        })
        .catch(error => {
            console.error(error);
            alert("登録に失敗しました");
        });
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



