const sign_in_btn = document.querySelector("#sign-in-btn");
const sign_up_btn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");
const sign_in_btn2 = document.querySelector("#sign-in-btn2");
const sign_up_btn2 = document.querySelector("#sign-up-btn2");

sign_up_btn.addEventListener("click", () => {
  container.classList.add("sign-up-mode");
});

sign_in_btn.addEventListener("click", () => {
  container.classList.remove("sign-up-mode");
});
sign_up_btn2.addEventListener("click", () => {
  container.classList.add("sign-up-mode2");
});
sign_in_btn2.addEventListener("click", () => {
  container.classList.remove("sign-up-mode2");
});

function validateForm(formType) {
  const password = document.getElementById(`password${formType}`).value;
  const confirmPassword = document.getElementById(
    `confirm_password${formType}`
  ).value;
  const confirmPasswordError = document.getElementById(
    `confirm_password_error${formType}`
  );

  confirmPasswordError.textContent = "";

  if (password !== confirmPassword) {
    confirmPasswordError.textContent =
      "Password and Confirm Password do not match.";
    return false;
  }

  return true;
}
function resetForm(type) {
  const fileInput = document.getElementById(`file-input-${type}`);
  const passwordInput = document.getElementById(`password${type}`);
  const confirmPasswordInput = document.getElementById(
    `confirm_password${type}`
  );

  fileInput.value = null;
  passwordInput.value = "";
  confirmPasswordInput.value = "";
  document.getElementById(`file-name-${type}`).innerText = "";
  document.getElementById(`confirm_password_error${type}`).textContent = "";
}

const formEncrypt = document.getElementById("form-encrypt");
formEncrypt.addEventListener("submit", (event) => {
  if (!validateForm("encrypt")) {
    event.preventDefault();
  }
});

//
//
//
//

function onClick(event, type) {
  let fileInput = document.getElementById(`file-input-${type}`);
  fileInput.click();
}

function onDragOver(event, type) {
  event.preventDefault();
  const dropArea = document.getElementById(`drop-area-${type}`);
  dropArea.classList.add("drag-over");
}

function onDragLeave(event, type) {
  event.preventDefault();
  const dropArea = document.getElementById(`drop-area-${type}`);
  dropArea.classList.remove("drag-over");
}

function onDrop(event, type) {
  event.preventDefault();
  const dropArea = document.getElementById(`drop-area-${type}`);
  dropArea.classList.remove("drag-over");
  let fileInput = document.getElementById(`file-input-${type}`);
  let file = event.dataTransfer.files[0];
  fileInput.files = event.dataTransfer.files;
  document.getElementById(
    `file-name-${type}`
  ).innerHTML = `<div class="file"><div class="logo"><div class="fas fa-file"></div></div><div class="text"><p>${file.name}</p></div></div>`;
}

const dropAreaEncrypt = document.getElementById("drop-area-encrypt");
dropAreaEncrypt.addEventListener("click", (event) => {
  onClick(event, "encrypt");
});
dropAreaEncrypt.addEventListener("dragover", (event) => {
  onDragOver(event, "encrypt");
});
dropAreaEncrypt.addEventListener("dragleave", (event) => {
  onDragLeave(event, "encrypt");
});
dropAreaEncrypt.addEventListener("drop", (event) => {
  onDrop(event, "encrypt");
});

const dropAreaDecrypt = document.getElementById("drop-area-decrypt");
dropAreaDecrypt.addEventListener("click", (event) => {
  onClick(event, "decrypt");
});
dropAreaDecrypt.addEventListener("dragover", (event) => {
  onDragOver(event, "decrypt");
});
dropAreaDecrypt.addEventListener("dragleave", (event) => {
  onDragLeave(event, "decrypt");
});
dropAreaDecrypt.addEventListener("drop", (event) => {
  onDrop(event, "decrypt");
});

function onChange(event, type) {
  document.getElementById(`file-name-${type}`).innerHTML = `
  <div class="file">
  <div class="logo"><div class="fas fa-file"></div></div>
  <div class="text">
    <p>${event.target.files[0].name}</p>
  </div>
</div>`;
}

const fileInputEncrypt = document.getElementById("file-input-encrypt");
fileInputEncrypt.addEventListener("change", (event) => {
  onChange(event, "encrypt");
});
const fileInputDecrypt = document.getElementById("file-input-decrypt");
fileInputDecrypt.addEventListener("change", (event) => {
  onChange(event, "decrypt");
});
