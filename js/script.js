let counter = document.querySelectorAll(".counter")

let Arr = Array.from(counter)

Arr.map((item)=>{
    let count = 0;
    let targetNumber = item.dataset.number ;
    let myInterval = setInterval(()=>{
        count++;
        item.innerHTML = count;
        if (count == targetNumber) {
            clearInterval(myInterval);
        }
    },10);
});