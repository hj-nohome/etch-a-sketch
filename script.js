const container = document.querySelector("div");
container.classList.add("grid"); //set container div with grid class

// Creates a default grid sized 16x16
function defaultGrid(){
    for(let i = 0; i < 256; i++)
        {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.textContent = i+1; //number the grids
            container.appendChild(cell);
        }
}

defaultGrid();

const rainbowColors = [
"#e73838ff",
"#FFA500",
"#FFF000",
"#804900ff",
"#c25812ff",
"#c05237ff",
"#fcf487ff"
];

function applyHover(event)
{
 const cell = event.target;
 const randomColor = rainbowColors[Math.floor(Math.random() * rainbowColors.length)];
 cell.style.backgroundColor = randomColor; //set random color
}

//hover effect
const colorChange = document.querySelectorAll(".cell");

colorChange.forEach( (cell) => { 
    cell.addEventListener("mouseenter",applyHover);
    // cell.addEventListener("mouseleave", () => {
    // cell.style.backgroundColor = ''; //reset to default
    // });

 } );