let Color = ["red", "blue", "green", "yellow"]

let rectangle = document.getElementsByClassName("rectangle");
for(let i=0; i<rectangle.length; i++) {
    let current = rectangle[i];
    current.CurrentColor = 0;
    current.addEventListener("click", () => {
        console.log(current.innerText);

       current.CurrentColor++;
       if(current.CurrentColor >)
    })
}