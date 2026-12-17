const registerButton = document.getElementById("registerButton");
const motorcycleForm = document.getElementById("motorcycleForm");
let editingId = null;
let maintenanceEditingId = null;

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
    let url;
    let method;

    if (editingId === null) {
        url = "/api/motorcycles";
        method = "POST";
    } else {
        url = `/api/motorcycles/${editingId}`;
        method = "PUT";
    }

    console.log("editingId:", editingId);
    console.log("URL:", url);
    console.log("Method:", method);

    fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(motorcycle)
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("保存に失敗しました");
            }

            alert("バイク情報を保存しました！");
            location.reload();
        })
        .catch(error => {
            console.error(error);
            alert("保存に失敗しました");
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

                const option = document.createElement("option");

                option.value = motorcycle.id;
                option.textContent = motorcycle.name;

                document.getElementById("motorcycleId")
                    .appendChild(option);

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

fetch("/api/maintenance-records")
    .then(response => response.json())
    .then(data => {
        const maintenanceList =
            document.getElementById("maintenanceList");

        if (data.length > 0) {
            maintenanceList.textContent = "";

            data.forEach(record => {
                const card = document.createElement("div");
                card.className = "maintenance-card";

                const name = document.createElement("h4");
                name.textContent = record.maintenanceName;

                const motorcycle = document.createElement("p");
                motorcycle.textContent = record.motorcycle.name;

                const date = document.createElement("p");
                date.textContent = `整備日：${record.maintenanceDate}`;

                const mileage = document.createElement("p");
                mileage.textContent = `走行距離：${record.mileage.toLocaleString()} km`;

                const cost = document.createElement("p");
                cost.textContent = `費用：¥${(record.cost ?? 0).toLocaleString()}`;

                const memo = document.createElement("p");
                memo.textContent = record.memo;

                card.appendChild(name);
                card.appendChild(motorcycle);
                card.appendChild(date);
                card.appendChild(mileage);
                card.appendChild(cost);
                card.appendChild(memo);

                const editButton = document.createElement("button");
                editButton.textContent = "編集";
                editButton.className = "edit-button";

                editButton.addEventListener("click", () => {
                    maintenanceEditingId = record.id;

                    document.getElementById("motorcycleId").value =
                        record.motorcycle.id;

                    document.getElementById("maintenanceName").value =
                        record.maintenanceName;

                    document.getElementById("maintenanceDate").value =
                        record.maintenanceDate;

                    document.getElementById("maintenanceMileage").value =
                        record.mileage;

                    document.getElementById("maintenanceCost").value =
                        record.cost ?? "";

                    document.getElementById("maintenanceMemo").value =
                        record.memo ?? "";

                    maintenanceForm.hidden = false;

                    maintenanceForm.querySelector('button[type="submit"]')
                        .textContent = "更新する";
                });

                const deleteButton = document.createElement("button");
                deleteButton.textContent = "削除";
                deleteButton.className = "delete-button";

                deleteButton.addEventListener("click", () => {
                    if (!confirm(`${record.maintenanceName}を削除しますか？`)) {
                        return;
                    }

                    fetch(`/api/maintenance-records/${record.id}`, {
                        method: "DELETE"
                    })
                        .then(response => {
                            if (!response.ok) {
                                throw new Error("削除に失敗しました");
                            }

                            alert("整備記録を削除しました！");
                            location.reload();
                        })
                        .catch(error => {
                            console.error(error);
                            alert("整備記録の削除に失敗しました");
                        });
                });

                card.appendChild(deleteButton);

                card.appendChild(editButton);
                maintenanceList.appendChild(card);
            });
        }
    });

const maintenanceRegisterButton =
    document.getElementById("maintenanceRegisterButton");

const maintenanceForm =
    document.getElementById("maintenanceForm");

maintenanceRegisterButton.addEventListener("click", () => {
    maintenanceEditingId = null;

    maintenanceForm.reset();

    maintenanceForm.querySelector('button[type="submit"]')
        .textContent = "登録する";

    maintenanceForm.hidden = false;
});

maintenanceForm.addEventListener("submit", event => {
    event.preventDefault();

    const record = {
        motorcycleId: Number(document.getElementById("motorcycleId").value),
        maintenanceName: document.getElementById("maintenanceName").value,
        maintenanceDate: document.getElementById("maintenanceDate").value,
        mileage: Number(document.getElementById("maintenanceMileage").value),
        cost: Number(document.getElementById("maintenanceCost").value),
        memo: document.getElementById("maintenanceMemo").value
    };

    let url;
    let method;

    if (maintenanceEditingId === null) {
        url = "/api/maintenance-records";
        method = "POST";
    } else {
        url = `/api/maintenance-records/${maintenanceEditingId}`;
        method = "PUT";
    }

    fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(record)
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("保存に失敗しました");
            }

            alert("整備記録を保存しました！");
            location.reload();
        })
        .catch(error => {
            console.error(error);
            alert("整備記録の保存に失敗しました");
        });
});


