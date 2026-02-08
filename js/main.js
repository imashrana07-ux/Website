// Loader
window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("loader").style.display="none";
        document.getElementById("main-content").classList.remove("hidden");
    }, 2000);
});

// Auto-rotating quotes
const quotes = [
    "“So many books, so little time.” – Frank Zappa",
    "“A reader lives a thousand lives before he dies.” – George R.R. Martin",
    "“Good friends, good books, and a sleepy conscience.” – Mark Twain"
];
let quoteIndex=0;
const quoteText=document.getElementById("quote-text");
function rotateQuote(){quoteText.textContent=quotes[quoteIndex]; quoteIndex=(quoteIndex+1)%quotes.length;}
setInterval(rotateQuote,5000); rotateQuote();

// Author data
const authors = [
    {
        name: "J.K. Rowling",
        desc: "British author, best known for the Harry Potter series which has sold over 500 million copies worldwide.",
        img: "images/jk_rowling.jpg"
    },
    {
        name: "George Orwell",
        desc: "English novelist and essayist, famous for dystopian novels '1984' and 'Animal Farm'.",
        img: "images/george_orwell.jpg"
    },
    {
        name: "Jane Austen",
        desc: "English novelist known for her novels about the British landed gentry, such as 'Pride and Prejudice'.",
        img: "images/jane_austen.jpeg"
    },
    {
        name: "J.R.R. Tolkien",
        desc: "English writer, poet, and philologist, best known for 'The Lord of the Rings' and 'The Hobbit'.",
        img: "images/tolkien.jpg"
    },
    {
        name: "Agatha Christie",
        desc: "English writer known for her 66 detective novels and short story collections, featuring Hercule Poirot and Miss Marple.",
        img: "images/agatha_christie.jpeg"
    }
];

// Select today's author
const today = new Date();
const authorIndex = today.getDate() % authors.length;
const todayAuthor = authors[authorIndex];

// Display author info
document.getElementById("author-name").textContent = todayAuthor.name;
document.getElementById("author-desc").textContent = todayAuthor.desc;
document.getElementById("author-img").src = todayAuthor.img;
document.getElementById("author-img").alt = todayAuthor.name;


// Newsletter subscription
document.getElementById("subscribe-btn").addEventListener("click", ()=>{
    const email=document.getElementById("newsletter-email").value;
    if(email){localStorage.setItem("newsletterEmail",email); document.getElementById("newsletter-msg").textContent="Subscribed successfully!";}
    else alert("Please enter a valid email.");
});

// Hamburger toggle
const hamburger=document.getElementById("hamburger");
const navUL=document.querySelector("header nav ul");
hamburger.addEventListener("click",()=>{navUL.classList.toggle("show");});

