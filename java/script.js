const form = document.getElementById("bookingForm");
const result = document.getElementById("result");

let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const departure = document.getElementById("departure").value;
    const destination = document.getElementById("destination").value;
    const date = document.getElementById("date").value;
    const seats = document.getElementById("seats").value;

    if (departure === destination) {
        result.textContent = "❌ Le départ et la destination ne peuvent pas être identiques.";
        result.style.color = "red";
        return;
    }

    const price = seats * 5000;

    const booking = {
        departure,
        destination,
        date,
        seats,
        price
    };

    bookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    result.style.color = "green";
    result.innerHTML = `
        ✅ Réservation confirmée <br>
        Trajet : ${departure} → ${destination} <br>
        Date : ${date} <br>
        Places : ${seats} <br>
        Montant : ${price.toLocaleString()} FCFA
    `;

    form.reset();
});
