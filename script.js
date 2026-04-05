let timeEl = document.querySelector("#time");
let dayEl = document.querySelector("#days");

let time = new Date();
let days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

let months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

setInterval(() => {
  let time = new Date();

  let hour = time.getHours();
  let min = time.getMinutes();
  let sec = time.getSeconds();

  hour = hour % 12;
  hour = hour ? hour : 12;

  let appm = 12 ? "PM" : "AM";

  timeEl.innerHTML = `
    <span class="hour">${hour}</span> :
    <span class="min">${min}</span> :
    <span class="sec">${sec} </span> -     
    <span class="ampm">${appm}</span>  
    `;

  let day = days[time.getDay()];
  let date = time.getDate();
  let month = months[time.getMonth()];
  let year = time.getFullYear();

  dayEl.innerHTML = `
    <span class="day">${day}</span> <br/>
    <span class="date">${date}</span> /
    <span class="month">${month}</span> /
    <span class="year">${year}</span>
    
`;
}, 1000);
