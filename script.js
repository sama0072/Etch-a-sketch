function create(){
    const rows = 16;
    const columns = 16;

    const gridContainer = document.getElementById("grid-container");

    for (let i = 0; i < rows; i++) {
        const gridRow = document.createElement("div");
        var name = "row" + i.toString();
        gridRow.id = name;
        gridRow.className = "grid-row";
        gridRow.textContent = "";

        gridContainer.appendChild(gridRow);

        for (let j = 0; j < columns; j++) {
        
        const gridItem = document.createElement("div");
        name = "co" + i.toString() + j.toString(); 

        gridItem.id = name;
        gridItem.className = "grid-item";
        gridItem.textContent = "";
        gridItem.addEventListener("mouseover",function(){
            gridItem.style.backgroundColor = "pink";
        });

        gridRow.appendChild(gridItem);
        }
    }   
}


function gridcreate(dimension){

    // if (dimension == 0){
    //     const rows = 16;
    //     const columns = 16;
    // }else{
    //     const rows = dimension;
    //     const columns = dimension;
    // }

    const rows = dimension;
    const columns = dimension;

    const gridContainer = document.getElementById("grid-container");

    for (let i = 0; i < rows; i++) {
        const gridRow = document.createElement("div");
        var name = "row" + i.toString();
        gridRow.id = name;
        gridRow.className = "grid-row";
        gridRow.textContent = "";

        gridContainer.appendChild(gridRow);

        for (let j = 0; j < columns; j++) {
        
        const gridItem = document.createElement("div");
        name = "co" + i.toString() + j.toString(); 

        gridItem.id = name;
        gridItem.className = "grid-item";
        gridItem.textContent = "";
        gridItem.addEventListener("mouseover",function(){
            gridItem.style.backgroundColor = "pink";
        });

        gridRow.appendChild(gridItem);
        }
    }   
}

function alertfunction(){
    var d = prompt("Enter dimensions");
    var a = parseInt(d);
    var t = document.getElementById("grid-container");
    t.textContent = "";
    gridcreate(a);
}