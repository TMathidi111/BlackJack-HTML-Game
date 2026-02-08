// let firstCard = getRandomCard()
// let secondCard = getRandomCard()
let cards = []
let sum = 0
let hasBlackJack = false
let isAlive = true
let message = ""
let messageEl = document.querySelector("#message-el")
let sumEl = document.querySelector("#sum-el")
let cardsEl = document.querySelector("#cards-el")

let card = getRandomCard()
sum += card
cards.push(card)

function StartGame(){
    
    if (sum < 21){
        message = "Do you want to draw a new card?"
        isAlive == true
        hasBlackJack == false
        
    } else if(sum === 21){
        message = "You win, BlackJack!"
        hasBlackJack = true
        isAlive == false
        EndGame()
        
    } else
    {
        message = "You're out the game"
        isAlive = false 
        hasBlackJack == false
        EndGame()
    }
    messageEl.textContent = message
    sumEl.textContent = "Sum: " + sum
    cardsEl.textContent = "Cards: " + cards
}

function NewCard(){
    let NewCard = getRandomCard()
    sum += NewCard
    cards.push(NewCard)
    StartGame()
}

function EndGame(){
    document.getElementById("newcard").disabled = true;
}

function ResetGame(){
    document.getElementById("newcard").disabled = false;
    sum = 0
    cards = []
    StartGame()
}


function getRandomCard(){

    let randomNumber = Math.floor(Math.random()*13) + 1
    if (randomNumber == 1){
        randomNumber = 11
        return randomNumber
    }
    else if(randomNumber == 11 || randomNumber == 12 || randomNumber == 13){
        randomNumber = 10
        return randomNumber
    }
    else {
        return randomNumber
    }
    
}