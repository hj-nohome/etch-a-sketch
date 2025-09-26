const container = document.querySelector("div");
container.classList.add("grid"); //set container div with grid class

const buttonGrid = document.createElement("button");
buttonGrid.classList.add("button");
buttonGrid.textContent= "Change Size";

const buttonReset = document.createElement("button");
buttonReset.classList.add("button");
buttonReset.textContent="Reset Sketch";

const body = document.querySelector("body");
const btnContainer =document.createElement("div");
btnContainer.classList.add("buttonBox");

btnContainer.appendChild(buttonGrid);
btnContainer.appendChild(buttonReset);

body.insertBefore(btnContainer,container); //insert at the top of the page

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

 //button function, changes sketch size
function changeSize()
{
    var gridNum= parseInt(prompt("How many squares per side? (Max 100)"));
    //reinforce max limit
    if(gridNum > 100)
        gridNum = 100;

    container.replaceChildren(); //clear grid
    newGrid(gridNum);
}

buttonGrid.addEventListener("click",changeSize);

//Creates a new grid with custom size
function newGrid(gridNum){
    container.style.setProperty("--cells-per-row",gridNum); //pass variable to css
    const cellHeight = 90 / gridNum; //in vh

    for(let i = 0; i < (gridNum*gridNum) ; i++)
        {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.style.height=`${cellHeight}vh`; //force height per row
            container.appendChild(cell);
        }

    //apply hover attributes to new cells
    let colorChange = document.querySelectorAll(".cell");

    colorChange.forEach( (cell) => { 
    cell.addEventListener("mouseenter",applyHover);
 } );
};

//for reset button
function resetSketch(){
    const gridCells = document.querySelectorAll(".cell");
    gridCells.forEach( (cell) => {cell.style.backgroundColor='white';});
};

buttonReset.addEventListener("click", resetSketch);

newGrid(16); //default grid