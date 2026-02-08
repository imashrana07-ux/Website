const genreSelect = document.getElementById("genre-select");
const lengthSelect = document.getElementById("length-select");
const pickBtn = document.getElementById("pick-btn");

const bookTitle = document.getElementById("book-title");
const bookAuthor = document.getElementById("book-author");
const bookImage = document.getElementById("book-image");
const saveBtn = document.getElementById("save-btn");

let currentBook = null;

// Pick a random book
pickBtn.addEventListener("click", () => {
    const genre = genreSelect.value;
    const length = lengthSelect.value;

    const filtered = bookData.filter(b => {
    return (!genre || b.genre === genre) && (!length || b.length === length);
    });


    if(filtered.length === 0){
        alert("No books found with selected filters!");
        return;
    }

    const randomBook = filtered[Math.floor(Math.random() * filtered.length)];
    currentBook = randomBook;

    // Update UI
    bookTitle.textContent = randomBook.title;
    bookAuthor.textContent = `by ${randomBook.author}`;
    bookImage.src = randomBook.image;

    // Add "pop" animation
    bookTitle.classList.add("animate-pop");
    setTimeout(() => bookTitle.classList.remove("animate-pop"), 300);
});

// Save to Reading List
saveBtn.addEventListener("click", () => {
    if(!currentBook) return alert("Pick a book first!");

    let readingList = JSON.parse(localStorage.getItem("readingList")) || [];
    readingList.push(currentBook);
    localStorage.setItem("readingList", JSON.stringify(readingList));
    alert(`${currentBook.title} saved to your reading list!`);
});
