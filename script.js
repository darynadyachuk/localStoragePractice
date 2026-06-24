const selector = document.getElementById("mood-select");
selector.addEventListener("change", function (event) {
  localStorage.setItem("selected_mood", event.target.value);
});

const itemPreview = document.getElementById("selectedPreview");
if (localStorage.getItem("selected_mood") === "rain") {
  itemPreview.textContent = "rain";
} else if (localStorage.getItem("selected_mood") === "fireplace") {
  itemPreview.textContent = "fireplace";
} else if (localStorage.getItem("selected_mood") === "space") {
  itemPreview.textContent = "space";
} else {
  console.log("Unknown selected option");
}
