const container = document.querySelector('.container');
const seats = document.querySelectorAll('.row .seat:not(.occupied)');
const count = document.getElementById('count');
const total = document.getElementById('total');
const movieSelect = document.getElementById('movie');

let ticketPrice = movieSelect.value;

// Update total and count
function updateSelectedCount() {
  const selectedSeats = document.querySelectorAll('.row .seat.selected');
  const selectedCount = selectedSeats.length;

  count.innerText = selectedCount;
  total.innerText = selectedCount * ticketPrice;
}

// Seat click
container.addEventListener('click', e => {
  if (e.target.classList.contains('seat') &&
      !e.target.classList.contains('occupied')) {
    e.target.classList.toggle('selected');
    updateSelectedCount();
  }
});

// Movie change
movieSelect.addEventListener('change', e => {
  ticketPrice = e.target.value;
  updateSelectedCount();
});

// Book button
function bookTickets() {
  if (count.innerText == 0) {
    alert("Please select seats!");
  } else {
    alert("🎉 Tickets Booked Successfully!");
  }
}
