document.getElementById("reportForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const type = document.getElementById("type").value.trim();
  const location = document.getElementById("location").value.trim();
  const description = document.getElementById("description").value.trim();
  const date = document.getElementById("date").value;

  if (!type || !location || !description || !date) {
    alert("Please fill in all required details before continuing.");
    return;
  }

  // All good → move to evidence page
  window.location.href = "evidence.html";
});
