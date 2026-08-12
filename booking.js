const form = document.getElementById("bookingForm");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const packageName = document.getElementById("package").value;
    const travelers = document.getElementById("travelers").value;
    const date = document.getElementById("date").value;

    document.getElementById("message").innerHTML =
        "✅ Booking Confirmed!<br><br>" +
        "Thank you, " + name + "!<br>" +
        "📦 Package: " + packageName + "<br>" +
        "👥 Travelers: " + travelers + "<br>" +
        "📅 Date: " + date + "<br>" +
        "📞 Phone: " + phone + "<br>" +
        "📧 Email: " + email;

    form.reset();

});