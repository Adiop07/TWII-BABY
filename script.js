const hugBtn = document.getElementById("hugBtn");
const hugModal = document.getElementById("hugModal");

hugBtn.addEventListener("click", () => {
  hugModal.style.display = "flex";
});

hugModal.addEventListener("click", () => {
  hugModal.style.display = "none";
});
