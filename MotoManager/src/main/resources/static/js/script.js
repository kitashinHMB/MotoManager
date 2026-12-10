
const registerButton = document.getElementById("registerButton");

registerButton.addEventListener("click", () => {
    alert("バイク登録機能はこれから実装します！");
});

fetch("/api/motorcycles")
    .then(response => response.json())
    .then(data => console.log(data));
