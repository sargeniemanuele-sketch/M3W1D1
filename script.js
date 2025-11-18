console.log('funziona'); //per vedere se la pagina è collegata

// ESERCIZIO 1


let link1 = document.querySelector('.blog-sidebar .p-4:nth-of-type(3) .list-unstyled li:nth-of-type(2)');

link1.style.display = 'none';


//ESERCIZIO 2

let pNone = document.querySelector('.lead.mb-0');
let link2 = document.querySelector('.font-weight-bold');

link2.addEventListener('click', rimuovi)
function rimuovi() {
    pNone.style.display = 'none';
}

//ESERCIZIO 3

let autori = document.querySelectorAll('.blog-post-meta a');

for (let i = 0; i < autori.length; i++) {
    autori[i].addEventListener('mouseenter', popUp)

    function popUp() {
        alert(this.textContent);
    }
}
