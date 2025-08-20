const clickbtn = document.getElementById('clicker');
const countdis = document.getElementById('count');
const char1 = document.getElementById('char1');
const char2 = document.getElementById('char2');
const char3 = document.getElementById('char3');
let count = 0;
let multiplier = 1;
clickbtn.addEventListener('click', () => {
    count += multiplier;
    countdis.textContent = count
})
char1.addEventListener('click', () => {
    if (count >= 10) {
        count -= 10;
        countdis.textContent = count;
        multiplier += 1;
        char1.remove()
        
    }
    else {
        alert('Not enough clicks!');
    }
})
char2.addEventListener('click', () => {
    let cost = 30
    if (count >= cost) {
        count -= cost;
        countdis.textContent = count;
        multiplier += 2;
        char2.remove()
        
    }
    else {
        alert('Not enough clicks!');
    }
})
char3.addEventListener('click', () => {
    let cost = 50
    if (count >= cost) {
        count -= cost;
        countdis.textContent = count;
        multiplier += 3;
        char3.remove()
        
    }
    else {
        alert('Not enough clicks!');
    }
})



