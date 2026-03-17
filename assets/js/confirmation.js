document.addEventListener('DOMContentLoaded', () => {
    const bookingDetailsContainer = document.getElementById('booking-details');
    const urlParams = new URLSearchParams(window.location.search);

    const destination = urlParams.get('destination');
    const guests = urlParams.get('guests');
    const arrival = urlParams.get('arrival');
    const leaving = urlParams.get('leaving');

    if (destination && guests && arrival && leaving) {
        bookingDetailsContainer.innerHTML = `
            <h3>Your Booking Receipt:</h3>
            <ul>
                <li><strong>Destination:</strong> ${destination}</li>
                <li><strong>Number of Guests:</strong> ${guests}</li>
                <li><strong>Arrival Date:</strong> ${arrival}</li>
                <li><strong>Leaving Date:</strong> ${leaving}</li>
            </ul>
        `;
    } else {
        bookingDetailsContainer.innerHTML = `<p>Could not retrieve booking details from URL.</p>`;
    }
});