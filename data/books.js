const books = [
    {
        id:1,
        title:"The Hobbit",
        author:"J.R.R. Tolkien",
        genre:"Fantasy",
        image:"images/hobbit.jpg",
        synopsis:"Bilbo Baggins, a hobbit, is swept into an epic quest...",
        series:["The Hobbit","The Lord of the Rings Trilogy"],
        reviews:[
            {reviewer:"Alice", rating:5, comment:"A timeless classic!"},
            {reviewer:"Bob", rating:4, comment:"Great adventure, a must-read!"}
        ]
    },
    {
        id:2,
        title:"1984",
        author:"George Orwell",
        genre:"Dystopian",
        image:"images/1984.jpg",
        synopsis:"A story about a totalitarian regime and surveillance...",
        series:[],
        reviews:[
            {reviewer:"John", rating:5, comment:"Extremely relevant."},
            {reviewer:"Mary", rating:4, comment:"Thought-provoking."}
        ]
    },
    {
        id:3,
        title:"Pride and Prejudice",
        author:"Jane Austen",
        genre:"Romance",
        image:"images/pride.jpg",
        synopsis:"A classic tale of love, society, and misunderstandings...",
        series:[],
        reviews:[
            {reviewer:"Emma", rating:5, comment:"Beautiful storytelling."}
        ]
    }
];

// data/books.js
const bookData = [
    { title: "1984", author: "George Orwell", genre: "fiction", length: "medium", image: "images/1984.jpg" },
    { title: "The Hobbit", author: "J.R.R. Tolkien", genre: "fantasy", length: "medium", image: "images/hobbit.jpg" },
    { title: "Dune", author: "Frank Herbert", genre: "sci-fi", length: "long", image: "images/dune.jpg" },
    { title: "Pride and Prejudice", author: "Jane Austen", genre: "fiction", length: "medium", image: "images/pride.jpg" },
    { title: "Harry Potter", author: "J.K. Rowling", genre: "fantasy", length: "long", image: "images/harrypotter.jpg" },
    { title: "The Martian", author: "Andy Weir", genre: "sci-fi", length: "medium", image: "images/martian.jpg" }
];
