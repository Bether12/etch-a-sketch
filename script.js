const container = document.querySelector('.container');

function createGrid(size=16){
    for(let i = 0; i<size; i++){
        let div = document.createElement('div');
        div.classList.add(`row${i}`);
        for(let j = 0; j<size; j++){
            const divChild = document.createElement('div');
            divChild.classList.add(`element${j}`);
            div.appendChild(divChild);
        }
        container.appendChild(div);
    }

}

createGrid();
