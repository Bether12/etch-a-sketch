const container = document.querySelector('.container');

for(let i = 0; i<16; i++){
    let div = document.createElement('div');
    div.classList.add(`row${i}`);
    for(let j = 0; j<16; j++){
        const divChild = document.createElement('div');
        divChild.classList.add(`element${j}`);
        div.appendChild(divChild);
    }
    container.appendChild(div);
    
}