// Handle "Get Started" button click
document.getElementById("startBtn").addEventListener("click", function() {
  alert("Welcome! Scroll down to register and find your match.");
  document.getElementById("register").scrollIntoView({ behavior: "smooth" });
});

// Handle registration form submission
document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you for registering! We will contact you soon.");
});

// Handle photo upload preview (multiple images, no overlap)
document.getElementById("photoUpload").addEventListener("change", function() {
  const preview = document.getElementById("preview");
  preview.innerHTML = ""; // clear previous previews
  const files = this.files;

  for (let i = 0; i < files.length; i++) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const img = document.createElement("img");
      img.src = e.target.result;
      preview.appendChild(img);
    };
    reader.readAsDataURL(files[i]);
  }
});
