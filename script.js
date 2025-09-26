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