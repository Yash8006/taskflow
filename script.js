// flags
let addTaskFlag = false;
let removeTaskFlag = false;
let openLock = "fa-lock-open";
let closeLock = "fa-lock";
let colorsArray = ["lightpink", "lightgreen", "lightblue", "black"];

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];


const dueDateInput = document.getElementById("dueDate");


function todayISO() {
  const t = new Date();
  const y = String(t.getFullYear());
  const m = t.getMonth();
  const month = months[m]
  console.log(month)
  const d = String(t.getDate())
  console.log(d)
  return `${y}-${month}-${d}`;
}

dueDateInput.setAttribute('min', todayISO())

todayISO()


// Buttons
const addBtn = document.querySelector(".add-btn");
const removeBtn = document.querySelector(".remove-btn");

const ticketsfromLS = JSON.parse(localStorage.getItem("myTickets")) || [];
console.log(ticketsfromLS);


let ticketsArr = ticketsfromLS;


//variables

let modalPriorityColor = "lightpink";

// Elements

const modalCont = document.querySelector(".modal-cont");
const taskArea = document.querySelector(".textArea-cont");
const mainCont = document.querySelector(".main-cont");
const allPriorityColors = document.querySelectorAll(".priority-color");

console.log(allPriorityColors);
// Toggle Modal Open and Close

addBtn.addEventListener("click", function () {
  if (addTaskFlag == false) {
    modalCont.style.display = "flex";
    addTaskFlag = true;
  } else {
    modalCont.style.display = "none";
    addTaskFlag = false;
  }
});

removeBtn.addEventListener("click", function () {
  removeTaskFlag = !removeTaskFlag;
  if (removeTaskFlag) {
    removeBtn.style.border = "2px solid white";
  } else {
    removeBtn.style.border = "2px solid transparent";
  }
});

modalCont.addEventListener("keydown", function (e) {
  if (e.key == "Shift") {
    const task = taskArea.value;
    const dueDateValue = dueDateInput.value
    console.log(dueDateValue)
    const id = shortid();
    console.log(id);
    generateTicket(task, modalPriorityColor, id, dueDateValue);

    ticketsArr.push({
      ticketTask: task,
      ticketColor: modalPriorityColor,
      ticketId: id,
    });

    updateLocalStorage();
  }
});

function generateTicket(taskParam, modalPriorityColor, id, dueDate) {
  const ticketCont = document.createElement("div");
  ticketCont.setAttribute("class", "ticket-cont");

  ticketCont.innerHTML = `<div class="ticket-color" style="background-color:${modalPriorityColor}"></div>
            <div class="ticket-id">${id} </div>
            <div class="task-area">${taskParam}</div>
            <div class="ticket-due">📅 ${dueDate}</div>
            <div class="ticket-lock"><i class="fa-solid fa-lock"></i></div>`;

  mainCont.appendChild(ticketCont);
  modalCont.style.display = "none";
  addTaskFlag = false;

  // handle the lock
  handleLock(ticketCont);

  handleColor(ticketCont);

  handleRemoval(ticketCont, id);
}

function init() {
  if (localStorage.getItem("myTickets")) {
    ticketsfromLS.forEach(function (ticket) {
      generateTicket(ticket.ticketTask, ticket.ticketColor, ticket.ticketId);
    });
  }
}

init();

// Priority Color Setting for Ticket

allPriorityColors.forEach(function (colorElem) {
  colorElem.addEventListener("click", function () {
    allPriorityColors.forEach(function (priorityColor) {
      priorityColor.classList.remove("active");
    });

    colorElem.classList.add("active");

    modalPriorityColor = colorElem.classList[0];
    console.log(modalPriorityColor);
  });
});

// Handle the Lock to update ticket Task
function handleLock(ticket) {
  const lockContainer = ticket.querySelector(".ticket-lock");
  const lockIcon = lockContainer.children[0];

  lockIcon.addEventListener("click", function () {
    const ticketTask = ticket.querySelector(".task-area");
    if (lockIcon.classList.contains(closeLock)) {
      lockIcon.classList.remove(closeLock);
      lockIcon.classList.add(openLock);

      // tickt task editable
      ticketTask.setAttribute("contenteditable", "true");
    } else {
      lockIcon.classList.remove(openLock);
      lockIcon.classList.add(closeLock);
      // tickt task not editable
      ticketTask.setAttribute("contenteditable", "false");
    }
  });
}

// handle Priority Color

function handleColor(ticket) {
  const ticketColorBand = ticket.querySelector(".ticket-color");
  ticketColorBand.addEventListener("click", function () {
    let currentColor = ticketColorBand.style.backgroundColor;
    // lightgreen
    // findIndex
    let currentColorIdx = colorsArray.findIndex(function (color) {
      return currentColor == color;
    });
    currentColorIdx++;
    const nextColorIdx = currentColorIdx % colorsArray.length;
    const nextColor = colorsArray[nextColorIdx];
    //

    ticketColorBand.style.backgroundColor = nextColor;
  });
}

function handleRemoval(ticket, id) {
  ticket.addEventListener("click", function () {
    if (!removeTaskFlag) return;

    // remove from UI
    ticket.remove();

    // remove from array
    ticketsArr = ticketsArr.filter(function (ticketObj) {
      return ticketObj.ticketId !== id;
    });

    updateLocalStorage();
  });
}

function updateLocalStorage() {
  localStorage.setItem("myTickets", JSON.stringify(ticketsArr));
}
const priorityColors = document.querySelector(".color-filters")
priorityColors.addEventListener("click", function (e) {
  const choice = e.target;

  // Check if the clicked element is one of the color filters
  if (choice.classList.length === 0) {
    return; // Clicked on the container, not a color div
  }

  // 1. Get the selected color string (e.g., "lightpink")
  const selectedColor = choice.classList[0]; // Gets the first class which is the color

  // 2. Clear 'active' from all filters and set 'active' on the chosen one
  // This is optional but good for UX
  document.querySelectorAll(".color-filters > div").forEach(div => {
    div.classList.remove("active");
  });
  choice.classList.add("active");

  const allTicketContainers = document.querySelectorAll(".ticket-cont");

  // Iterate over all ticket containers
  allTicketContainers.forEach(ticketCont => {
    const ticketColorBand = ticketCont.querySelector(".ticket-color");
    // Get the background color style of the ticket
    const ticketColor = ticketColorBand.style.backgroundColor;

    // 3. Compare the selected color with the ticket's actual color style
    // Note: The colors in 'colorsArray' match your style names.
    if (ticketColor === selectedColor) {
      // Show the ticket container
      ticketCont.style.display = "block";
    } else {
      // Hide the ticket container
      ticketCont.style.display = "none";
    }
  });

  // Optional: Add logic to show ALL tickets when the filter is clicked twice or a "Show All" button is pressed.
});

