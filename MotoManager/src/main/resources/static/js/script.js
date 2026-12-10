const registerButton = document.getElementById("registerButton");
const motorcycleForm = document.getElementById("motorcycleForm");
let editingId = null;

registerButton.addEventListener("click", () => {
    editingId = null;

    motorcycleForm.reset();

    motorcycleForm.querySelector('button[type="submit"]')
        .textContent = "登録する";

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

                const deleteButton = document.createElement("button");
                deleteButton.textContent = "削除";
                deleteButton.className = "delete-button";

                deleteButton.addEventListener("click", () => {
                    if (!confirm(`${motorcycle.name}を削除しますか？`)) {
                        return;
                    }

                    fetch(`/api/motorcycles/${motorcycle.id}`, {
                        method: "DELETE"
                    })
                        .then(response => {
                            if (!response.ok) {
                                throw new Error("削除に失敗しました");
                            }

                            alert("バイクを削除しました！");
                            location.reload();
                        })
                        .catch(error => {
                            console.error(error);
                            alert("削除できませんでした。整備記録などを確認してください。");
                        });
                });

                const editButton = document.createElement("button");
                editButton.textContent = "編集";
                editButton.className = "edit-button";

                editButton.addEventListener("click", () => {
                    editingId = motorcycle.id;

                    document.getElementById("name").value = motorcycle.name;
                    document.getElementById("manufacturer").value = motorcycle.manufacturer;
                    document.getElementById("year").value = motorcycle.year;
                    document.getElementById("mileage").value = motorcycle.mileage;

                    motorcycleForm.hidden = false;

                    motorcycleForm.querySelector('button[type="submit"]')
                        .textContent = "更新する";
                });

                card.appendChild(editButton);

                card.appendChild(deleteButton);

                motorcycleList.appendChild(card);
            });
        }
    });



