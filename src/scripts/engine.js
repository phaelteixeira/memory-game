const emojis = [
    "🎶",
    "🎶",
    "👻",
    "👻",
    "🤖",
    "🤖",
    "🦁",
    "🦁",
    "👽",
    "👽",
    "☠️",
    "☠️",
    "🥴",
    "🥴",
    "😎",
    "😎"
]
let openCards = []
let tentativas = 0
let pares = 0

let shuffleEmojis = emojis.sort(() => (Math.random() > 0.5 ? 2 : -1))

for(let i = 0; i < emojis.length; i++) {
    let box = document.createElement("div")
    box.className = 'item'
    box.innerHTML = shuffleEmojis[i]
    box.onclick = handleClick
    document.querySelector('.game').appendChild(box)
}

function handleClick() {
    if (openCards.length < 2) {
        this.classList.add('boxOpen')
        openCards.push(this)
    }

    if(openCards.length == 2) {
        setTimeout(checkMatch, 500)
    }
}

function checkMatch() {
    if (openCards[0].innerHTML === openCards[1].innerHTML) {
        openCards[0].classList.add('boxMatch')
        openCards[1].classList.add('boxMatch')
        pares++
        document.querySelector('#pares_acertados').innerHTML = pares
    } else {
        openCards[0].classList.remove('boxOpen')
        openCards[1].classList.remove('boxOpen')
        tentativas++
        document.querySelector('#num_tentativas').innerHTML = tentativas
    }

    openCards = []

    if (document.querySelectorAll('.boxMatch').length === emojis.length) { 
        alert('Jogo finalizado! Parabéns! O jogo será reiniciado automáticamente em 10s')
        setInterval(() => {window.location.reload()}, 10000)
    }
}