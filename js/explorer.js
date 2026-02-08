const booksContainer = document.getElementById('booksContainer');
const searchInput = document.getElementById('searchInput');
const modal = document.getElementById('bookModal');
const modalTitle = document.getElementById('modalTitle');
const modalSynopsis = document.getElementById('modalSynopsis');
const modalSeries = document.getElementById('modalSeries');
const modalReviews = document.getElementById('modalReviews');
const closeBtn = document.querySelector('.close');



// Render cards
function displayBooks(bookList){
    booksContainer.innerHTML = '';
    bookList.forEach(book=>{
        const card = document.createElement('div');
        card.className='book-card';
        card.innerHTML=`
            <img src="${book.image}" alt="${book.title}">
            <div class="book-info">
                <h3>${book.title}</h3>
                <p>${book.author}</p>
            </div>
        `;
        card.addEventListener('click',()=>openModal(book));
        booksContainer.appendChild(card);
    });
}

// Open modal
function openModal(book){
    modalTitle.textContent = book.title;
    modalSynopsis.textContent = book.synopsis;

    // Series
    modalSeries.innerHTML='';
    if(book.series.length>0){
        book.series.forEach(s=>{
            const li=document.createElement('li');
            li.textContent=s;
            modalSeries.appendChild(li);
        });
    } else { modalSeries.innerHTML='<li>None</li>'; }

    // Reviews
    modalReviews.innerHTML=`<tr><th>Reviewer</th><th>Rating</th><th>Comment</th></tr>`;
    book.reviews.forEach(r=>{
        const row=document.createElement('tr');
        row.innerHTML=`<td>${r.reviewer}</td><td>${r.rating}</td><td>${r.comment}</td>`;
        modalReviews.appendChild(row);
    });

    modal.style.display='flex';
}

// Close modal
closeBtn.addEventListener('click',()=> modal.style.display='none');
window.addEventListener('click', e=>{if(e.target===modal) modal.style.display='none';});

// Filter/search books
searchInput.addEventListener('input',()=>{
    const term=searchInput.value.toLowerCase();
    const filtered=books.filter(b=> 
        b.title.toLowerCase().includes(term) ||
        b.author.toLowerCase().includes(term) ||
        b.genre.toLowerCase().includes(term)
    );
    displayBooks(filtered);
});

// Initial render
displayBooks(books);
