
rollButton = document.getElementById("roll");
rollButton.onclick = function() {
    numdice = document.getElementById("dice").value;
    const result = [];
    const diceImage = [];
    for (let i = 0; i < numdice; i++) {
        let randomNum = Math.floor(Math.random() * 6) + 1;
        result.push(randomNum);
        diceImage.push(`<img src="image/d${randomNum}.png" alt="Dice ${randomNum}">`);
        
    
    }
    document.getElementById("diceresult").innerText = `You rolled: ${result.join(", ")}`;
    document.getElementById("diceImage").innerHTML = diceImage.join("");
}