

document.querySelectorAll('button').forEach(button => {
    button.addEventListener("click", handleClick);
}

);

function handleClick(event) {
    const button = event.target; // this is the exact button clicked
    console.log(button);         // shows the full HTML element
    console.log(button.outerHTML); // shows the button's HTML as string
    console.log(button.innerHTML); // shows the button's inner content
    soundFile = button.getAttribute("data-sound"); // shows the value of data-sound attribute
    console.log(soundFile);
    if (soundFile) {
        const audio = new Audio(soundFile); // create Audio object
        audio.play();                        // play the sound
    }
}

document.addEventListener('mousedown', () => isMouseDown = true);
document.addEventListener('mouseup', () => isMouseDown = false);

document.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    //console.log('key pressed:', key);
    document.querySelectorAll('button').forEach((button) =>{
        class_key = button.getAttribute('class')[0];
        if (key === class_key) {
            soundFile = button.getAttribute("data-sound");
            const audio = new Audio(soundFile);
            audio.play();
        }
    });
});
// Select all buttons
document.querySelectorAll('button').forEach((button) => {
    // Add mouseenter event listener to each button
    button.addEventListener('mouseenter', () => {
        if (isMouseDown){
            const classKey = button.getAttribute('class')[0].toLowerCase();
            const soundFile = button.getAttribute('data-sound');
            const audio = new Audio(soundFile);
            audio.play();
          
        }else{
        
        }

    });
});   

