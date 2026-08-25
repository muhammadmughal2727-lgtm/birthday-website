// ===============================
// BIRTHDAY WEBSITE SCRIPT
// ===============================

let pin = "";
const correctPin = "2807";

let currentPage = 1;
const totalPages = 5;


// ===============================
// LOADING SCREEN
// ===============================

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loadingScreen").classList.add("hidden");

        document.getElementById("lockScreen").classList.remove("hidden");

    }, 3000);

});


// ===============================
// PIN KEYPAD
// ===============================

function pressKey(number) {

    if (pin.length >= 4) {
        return;
    }

    pin += number;

    updatePinDisplay();
}


function clearPin() {

    pin = "";

    updatePinDisplay();

    document.getElementById("wrongPin").textContent = "";

}


function updatePinDisplay() {

    const display = document.getElementById("pinDisplay");

    let dots = "";

    for (let i = 0; i < 4; i++) {

        if (i < pin.length) {
            dots += "● ";
        } else {
            dots += "• ";
        }

    }

    display.textContent = dots.trim();

}


// ===============================
// CHECK PIN
// ===============================

function checkPin() {

    const wrongPin = document.getElementById("wrongPin");

    if (pin === correctPin) {

        wrongPin.textContent = "";

        document.getElementById("lockScreen").classList.add("hidden");

        document.getElementById("birthdayPage").classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } else {

        wrongPin.textContent = "Wrong code 💔 Try again.";

        pin = "";

        updatePinDisplay();

    }

}


// ===============================
// OPEN BIRTHDAY BOOK
// ===============================

function openBook() {

    const book = document.getElementById("bookSection");

    book.classList.remove("hidden");

    setTimeout(() => {

        book.scrollIntoView({
            behavior: "smooth"
        });

    }, 100);

}


// ===============================
// BIRTHDAY NOTES
// ===============================

const notes = [

    {
        title: "A Little Note For You 💗",

        text: `
        Happy Birthday to one of the most beautiful souls I've ever known.

        <br><br>

        You deserve all the happiness, smiles and beautiful moments in the world. ✨
        `
    },

    {
        title: "You Are Special 🌸",

        text: `
        There is something genuinely special about you.

        <br><br>

        Your kindness, your smile and the way you make ordinary moments feel beautiful
        are things that make you truly unforgettable. 🦋
        `
    },

    {
        title: "Never Forget This 🧸",

        text: `
        I hope you always remember how amazing you are.

        <br><br>

        Keep smiling, keep dreaming and never stop being the wonderful person you are.
        You deserve beautiful things in life. 🌷
        `
    },

    {
        title: "For Your New Chapter ✨",

        text: `
        Another year of your life begins today.

        <br><br>

        I hope this new chapter brings you countless smiles, wonderful memories,
        exciting adventures and everything your heart wishes for. 💕
        `
    },

    {
        title: "One Last Thing 💌",

        text: `
        Happy Birthday, my girl. 🎂💗

        <br><br>

        May you always have reasons to smile, people who genuinely care about you
        and beautiful memories that stay with you forever.

        <br><br>

        Keep shining. You are truly special. 🌸🦋
        `
    }

];


// ===============================
// UPDATE BOOK PAGE
// ===============================

function updatePage() {

    const title = document.getElementById("noteTitle");

    const text = document.getElementById("noteText");

    const pageNumber = document.getElementById("pageNumber");

    title.innerHTML = notes[currentPage - 1].title;

    text.innerHTML = notes[currentPage - 1].text;

    pageNumber.textContent =
        currentPage + " / " + totalPages;


    document.getElementById("prevBtn").disabled =
        currentPage === 1;


    document.getElementById("nextBtn").textContent =
        currentPage === totalPages
            ? "Finish 💗"
            : "Next →";

}


// ===============================
// NEXT PAGE
// ===============================

function nextPage() {

    if (currentPage < totalPages) {

        currentPage++;

        updatePage();

    } else {

        openFinalMessage();

    }

}


// ===============================
// PREVIOUS PAGE
// ===============================

function previousPage() {

    if (currentPage > 1) {

        currentPage--;

        updatePage();

    }

}


// ===============================
// FINAL MESSAGE
// ===============================

function openFinalMessage() {

    const finalSection =
        document.getElementById("finalSection");

    finalSection.classList.remove("hidden");

    setTimeout(() => {

        finalSection.scrollIntoView({
            behavior: "smooth"
        });

    }, 100);

}


// ===============================
// INITIAL PAGE
// ===============================

updatePage();