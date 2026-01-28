// script.js

// Function to handle button click events
function selectOption(option) {
if (option === 'yes') {


// ✅ Hide buttons immediately (critical)
document.getElementById('options').style.display = 'none';


flashRainbowColors(function() {
document.getElementById('question').style.display = 'none';
displayGifAndValentineMessage();
});


} else if (option === 'no') {
document.getElementById('no-button').innerText = 'You sure?';


var yesButton = document.getElementById('yes-button');
var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
var newSize = parseFloat(currentFontSize) * 2;
yesButton.style.fontSize = newSize + 'px';
} else {
alert('Invalid option!');
}
}

// Function to flash rainbow colors and then execute a callback function
function flashRainbowColors(callback) {
    var colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    var i = 0;

    var interval = setInterval(function() {
        document.body.style.backgroundColor = colors[i];
        i = (i + 1) % colors.length;
    }, 200);

    setTimeout(function() {
        clearInterval(interval);
        document.body.style.backgroundColor = '';
        if (callback) callback();
    }, 2000);
}

// ❌ REMOVED initial cat display
// function displayCat() {}

// ❌ REMOVED cat-heart display
// function displayCatHeart() {}

function displayGifAndValentineMessage() {
    const imageContainer = document.getElementById('image-container');

    // Clear anything inside it
    imageContainer.innerHTML = '';

    // Wrapper to center everything
    const container = document.createElement('div');
    container.style.textAlign = 'center';
    container.style.marginTop = '20px';

    // ✅ GIF (above)
    const gif = new Image();
    gif.src = 'catters.gif';
    gif.alt = 'Cute cat gif';
    gif.style.display = 'block';
    gif.style.margin = '0 auto 15px';

    // ✅ Message (below)
    const message = document.createElement('div');
    message.innerHTML = `
        <h2>Valentine's Day Plan 💗</h2>
        <p>
            <strong>Where:</strong> The Spotted Pig, Proscenium Rockwell<br>
            <strong>Attire:</strong> Semi-Formal<br>
            <strong>Transportation:</strong> I drive<br>
            <strong>Planned Dinner Time:</strong> 8pm Reservation<br>
            <strong>Pickup Time:</strong> 5pm (will leave around this time also)
        </p>
    `;

    // Append in order
    container.appendChild(gif);
    container.appendChild(message);
    imageContainer.appendChild(container);
}