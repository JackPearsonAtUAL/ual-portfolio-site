const hours_hand = document.getElementById('hours');
const min_hand = document.getElementById('minutes');
const sec_hand = document.getElementById('seconds');

let minutes;
let hours;

updateClock();


function getTime(){
    hours = new Date().getHours();
    hours = hours > 12 ? hours - 12 : hours;
    minutes = new Date().getMinutes();
    seconds = new Date().getSeconds();
}

function updateClock(){
    getTime();

    hours_hand.style.transform = 'rotate('+hours*30+'deg)';

    min_hand.style.transform = 'rotate('+minutes*6+'deg)';

    sec_hand.style.transform = 'rotate('+seconds*6+'deg)';

    setTimeout(updateClock, 1000);
}