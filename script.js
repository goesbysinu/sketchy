function createGrid() {
    for (let i = 0; i < 16; i++) {
        let parentDiv = document.createElement("div");
        parentDiv.classList.toggle("parent-flex");

        for (let j = 0; j < 16; j++) {
            let childDiv = document.createElement("div");
            childDiv.classList.toggle("child-flex");

            childDiv.addEventListener("mouseenter", (e) => {
                e.target.style.backgroundColor = "#313a31ff";
            })

            parentDiv.appendChild(childDiv);
        }
        let containerDiv = document.querySelector(".container");
        containerDiv.appendChild(parentDiv);
    }
}

createGrid();