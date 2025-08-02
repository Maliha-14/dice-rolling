let userInp = Number(prompt('Enter the number between 1-6'))

let randomNumber = Math.floor(Math.random() * 6) + 1;

if (userInp < 1 || userInp > 6 || !Number.isInteger(userInp)) {
    alert("Please enter a whole number between 1 and 6");
}

if (userInp === randomNumber) {
    console.log(randomNumber);
 document.write(`Your dice matched! <img src="images/${randomNumber}.svg">`);
    
}
 else {
    
    console.log("Try again. The dice showed: " + randomNumber);
    document.write(`<p>No match.</p>`)
}