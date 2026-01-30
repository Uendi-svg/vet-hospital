
document.addEventListener("DOMContentLoaded", () => {
  console.log("✅ Script loaded successfully");

  const form = document.getElementById("visitForm");
  const message = document.getElementById("formMessage");

  // Nëse forma nuk ekziston në këtë faqe, dil pa error
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const pet = document.getElementById("pet").value.trim();
    const date = document.getElementById("date").value.trim();

    if (!name || !pet || !date) {
      message.textContent = "⚠️ Please fill in all required fields.";
      message.style.color = "red";
      message.style.fontWeight = "500";
      return;
    }

    
    message.textContent = "⏳ Booking your visit...";
    message.style.color = "#007bff";
    message.style.fontWeight = "500";

    setTimeout(() => {
      message.textContent = `✅ Thank you, ${name}! Your visit for ${pet} has been booked on ${date}.`;
      message.style.color = "green";
      message.style.fontWeight = "600";
      form.reset();
    }, 1500);
  });
});
