function rollDice(){
    const NoOfDice= document.getElementById("NoOfDice").value;
    const DiceResult= document.getElementById("DiceResult");
    const DiceImages= document.getElementById("DiceImages");
    const values = [];
    const images = [];

    for(let i=0; i<NoOfDice; i++){
        const value = Math.floor(Math.random()*6)+1;
        values.push(value);
        images.push(`<img src="dice_images/Dice-${value}.png">`);

    }
    DiceResult.textContent=`dice: ${values.join(',')}`;
    DiceImages.innerHTML=images.join('');

    
}