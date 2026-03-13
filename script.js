const form = document.getElementById("bookingForm");
const list = document.getElementById("bookingList");

form.addEventListener("submit", function(e){

e.preventDefault();

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const date = document.getElementById("date").value;
const time = document.getElementById("time").value;

const bookingItem = document.createElement("li");

bookingItem.textContent =
name + " booked on " + date + " at " + time;

list.appendChild(bookingItem);

form.reset();

});