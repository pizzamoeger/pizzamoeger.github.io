const days = [3,16,11,5,13,14,20,18,23,4,10,6,24,7,19,2,8,1,12,15,17,22,21,9];
const msgs = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24"];

// TODO: update every day
const availableDays = [1, 2, 3, 4, 5, 6, 7];

const grid = document.getElementById('grid'),dlg=document.getElementById('dlg');
const colors = ["#c8553d","#2f6f5e","#b8862b","#7a3b52","#3b5b86","#9a4a2e"];
const shadowColors = ["#c8553d66","#2f6f5e66","#b8862b66","#7a3b5266","#3b5b8666","#9a4a2e66"];
const backgroundColors = ["#c8553d22","#2f6f5e22","#b8862b22","#7a3b5222","#3b5b8622","#9a4a2e22"];

let opened = [];

try {
    opened=JSON.parse(localStorage.getItem('advent-opened')||'[]')
} catch(e) {}

function save() {
    try {
        localStorage.setItem('advent-opened',JSON.stringify(opened))
    } catch(e) {}
}

function render() {
    grid.innerHTML='';
    for (let i=0; i<24; i++) {
        const day = days[i];
        const b=document.createElement('button');

        b.className = 'door' + (opened.includes(day)?' opened':'') + (availableDays.includes(day)?'':' disabled');

        if (!availableDays.includes(day)) {
            b.disabled = true;
        }

        const clrIndex=(day*5)%colors.length;
        b.style.setProperty('--c',colors[clrIndex]);
        b.style.setProperty('--sc',shadowColors[clrIndex]);
        b.style.setProperty('--bc',backgroundColors[clrIndex]);
        
        b.textContent=day;

        b.setAttribute('aria-label','Day '+day+(opened.includes(day)?', opened':''));

        b.onclick = ()=> {
            document.getElementById('dday').textContent=day;
            document.getElementById('dmsg').textContent=msgs[day-1];
            dlg.showModal();
            if (!opened.includes(day)) {
                opened.push(day);
                save();
                b.classList.add('opened');
            }
        };
        
        grid.appendChild(b);
    }
    
}

document.getElementById('close').onclick=()=>dlg.close();

dlg.addEventListener('click', e=>{
    if (e.target===dlg)
        dlg.close()
    });

document.getElementById('reset').onclick=()=>{opened=[];save();render()};

render();
