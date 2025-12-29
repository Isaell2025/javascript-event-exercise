document.addEventListener("DOMContentLoaded", function () {
  const boxContainer = document.getElementById("box-container");
  const newBoxButton = document.getElementById("new-box-button");
  const colorForm = document.getElementById("color-form");
  const colorInput = document.getElementById("color-input");

  let box = null;
  let boxCount = 0;

  function createBox() {
    const box = document.createElement("div");

    box.classList.add("box");
    box.setAttribute("data-id", boxCount);
    box.textContent = `Box ${box.idCount}`;

    if (selectedColor) {
      box.style.backgroundColor = selectedColor;
    }

    boxContainer.appendChild(box);
    boxCount++;
  }

  // Handle color form submission
  colorForm.addEventListener("submit", function (event) {
    event.preventDefault();

    selectedColor = colorInput.value.trim();

    const boxes = document.querySelectorAll(".box");
    for (const box of boxes) {
      box.style.backgroundColor = selectedColor;
    }

    colorInput.value = "";
  });

  // Handle new box button click (prevent form submission)
  newBoxButton.addEventListener("click", function (event) {
    event.preventDefault();
    createBox();
  });

  // Remove box on double-click
  document.addEventListener("dblclick", function (event) {
    if (event.target.classList.contains("box")) {
      event.target.remove();
    }
  });

  // Show coordinates on hover
  document.addEventListener("mouseover", function (event) {
    if (event.target.classList.contains("box")) {
      event.target.textContent = `x: ${event.pageX}, y: ${event.pageY}`;
    }
  });

  // Restore box ID on mouse out
  document.addEventListener("mouseout", function (event) {
    if (event.target.classList.contains("box")) {
      const id = event.target.getAttribute("data-id");
      event.target.textContent = `Box ${id}`;
    }
  });

  // Add new box on "N" key press
  window.addEventListener("keydown", function (event) {
    if (event.target.id === "color-input") return;

    if (event.key === "n" || event.key === "N") {
      createBox();
    }
  });
});