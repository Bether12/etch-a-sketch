const container = document.querySelector('.container');
const button = document.querySelector('button');

function increaseOpacity(e){
    let value = parseFloat(e.target.style.opacity);
    if(value<1){
        value+=0.1;
        e.target.style.opacity = `${value}`;
        console.log(value);
    }
}

function randomColor(e){
    e.target.style.backgroundColor = `rgb(${Math.floor(Math.random()*255)},${Math.floor(Math.random()*255)},${Math.floor(Math.random()*255)})`;
}

function createGrid(size=16){
    for(let i = 0; i<size; i++){
        let div = document.createElement('div');
        div.classList.add(`row${i}`);
        for(let j = 0; j<size; j++){
            let divChild = document.createElement('div');
            divChild.classList.add(`element${j}`);
            divChild.style.width = `${350/size}px`;
            divChild.style.height = `${350/size}px`;
            divChild.style.opacity = '0.1';
            //this event listener makes possible painting in the container 
            divChild.addEventListener('mouseover', randomColor)
            divChild.addEventListener('mouseover', increaseOpacity)
            div.appendChild(divChild);
        }
        container.appendChild(div);
    }

}

createGrid();
let actualGridSize =16;
button.addEventListener('click', ()=>{
    let newGridSize = prompt('Insert the new grid height or width dimension');
    if(newGridSize>100){
        alert('The maximum size allowed is 100');
    }else{
        for(let i =0; i<actualGridSize; i++){
            let div = document.querySelector(`.row${i}`);
            div.remove();
        }
        createGrid(newGridSize);
        actualGridSize = newGridSize;
    }
})


