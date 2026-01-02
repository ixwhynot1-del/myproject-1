let isOn = false;
let onText = "Сейчас: ВКЛ";
let offText = "Сейчас: ВЫКЛ";
let systemOn = "Система включена";
let systemOff = "Система выключена";

let clickCount = 0;

const btn = document.getElementById('btn');
const status = document.getElementById('status');
const system = document.getElementById('system');

btn.onclick = function () {
    clickCount++;
    console.log(clickCount);

    if (isOn === true) {
        status.textContent = offText;
        system.textContent = systemOff;
        isOn = false;
    } else {
        status.textContent = onText;
        system.textContent = systemOn;
        isOn = true;
    }
};
 
