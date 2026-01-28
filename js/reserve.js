document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("reservationForm");
  const successMessage = document.getElementById("successMessage");

  if (!form) {
    console.warn("Reservation form not found.");
    return;
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const people = document.getElementById("people").value;

    if (!name || !email || !phone || !date || !time || !people) {
      alert("Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Enter a valid email.");
      return;
    }

    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
      alert("Enter a valid 10-digit phone number.");
      return;
    }

    const reservationData = {
      name,
      email,
      phone,
      date,
      time,
      people,
    };

    try {
      await axios.post("http://localhost:3003/reservations", reservationData);
      alert("You have sucessfully booked a table!");
      form.reset();
      
    } catch (error) {
      console.error("Reservation failed:", error);
      alert("Error booking table. Try again later.");
    }
  });
});
