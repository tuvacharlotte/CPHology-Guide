
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
const links = document.querySelectorAll(".nav-links a");

burger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  burger.classList.toggle("active");
});

links.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    burger.classList.remove("active");
  });
});
