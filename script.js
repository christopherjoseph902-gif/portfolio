const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const whatsappMessage =
    `Hello Chris, my name is ${name}.\n` +
    `My email is: ${email}\n\n` +
    `Message: ${message}`;

  const whatsappURL = `https://wa.me/255798971735?text=${encodeURIComponent(whatsappMessage)}`;

  window.location.href = whatsappURL;
});