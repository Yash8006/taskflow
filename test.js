const movies = localStorage.getItem("myMovies")
const movieObjs = JSON.parse(movies)
console.log(movieObjs)
     const priorityColors = document.querySelector(".color-filters")
priorityColors.addEventListener("click", function(e){
//     const choice = e.target;
    
//     // Check if the clicked element is one of the color filters
//     if (choice.classList.length === 0) {
//         return; // Clicked on the container, not a color div
//     }
    
//     // 1. Get the selected color string (e.g., "lightpink")
//     const selectedColor = choice.classList[0]; // Gets the first class which is the color
    
//     // 2. Clear 'active' from all filters and set 'active' on the chosen one
//     // This is optional but good for UX
//     document.querySelectorAll(".color-filters > div").forEach(div => {
//         div.classList.remove("active");
//     });
//     choice.classList.add("active");

//     const allTicketContainers = document.querySelectorAll(".ticket-cont");
    
//     // Iterate over all ticket containers
//     allTicketContainers.forEach(ticketCont => {
//         const ticketColorBand = ticketCont.querySelector(".ticket-color");
//         // Get the background color style of the ticket
//         const ticketColor = ticketColorBand.style.backgroundColor; 
        
//         // 3. Compare the selected color with the ticket's actual color style
//         // Note: The colors in 'colorsArray' match your style names.
//         if (ticketColor === selectedColor) {
//             // Show the ticket container
//             ticketCont.style.display = "block";
//         } else {
//             // Hide the ticket container
//             ticketCont.style.display = "none";
//         }
//     });
    
//     // Optional: Add logic to show ALL tickets when the filter is clicked twice or a "Show All" button is pressed.
// });

