const MyLibrary = [];

class Book {
    // constructor
    constructor(title, author, pages, status){
        this.id = crypto.randomUUID();
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.status = status;
    }
}

const form = document.querySelector('.add-book-form');
const bookList = document.querySelector('.book-list');
const total_books = document.querySelector('.total-books span');
const empty_list = document.querySelector('.empty-list');

function renderBookList(){
    bookList.innerHTML = "";
    for (let i = 0; i < MyLibrary.length; i++){
        const book = MyLibrary[i];

        const div_book = document.createElement("div");
        div_book.classList.add("book");
        div_book.dataset.id = book.id;

        const book_info = document.createElement("div");
        book_info.classList.add("book-info");

        const title = document.createElement("p");
        const other_info = document.createElement("p");
        title.classList.add("title");
        other_info.classList.add("other-info");

        title.textContent = book.title;
        other_info.textContent = `${book.author} | ${book.pages} pages`;
        book_info.append(title);
        book_info.append(other_info);

        const status_button = document.createElement("button");
        status_button.classList.add("status-button");

        if (book.status === "completed"){
            status_button.classList.add("status-button-completed")
            status_button.textContent = "Completed";
        } else if (book.status === "reading"){
            status_button.classList.add("status-button-reading");
            status_button.textContent = "Reading";
        } else {
            status_button.classList.add("status-button-unread");
            status_button.textContent = "Unread";
        }

        const remove_button = document.createElement("button");
        remove_button.classList.add("remove-button");
        remove_button.textContent = "Remove";

        div_book.append(book_info);
        div_book.append(status_button);
        div_book.append(remove_button);

        bookList.append(div_book);
    }
    total_books.textContent = MyLibrary.length;
    
    if (MyLibrary.length === 0) {
        empty_list.classList.remove("hidden");
    } else {
        empty_list.classList.add("hidden")
    }
}

form.addEventListener("submit", e => {
    e.preventDefault();

    const title = form.elements.title.value;
    const author = form.elements.author.value;
    const pages = form.elements.pages.value;
    const status = form.elements.status.value;
    
    const book = new Book(title,author,pages,status);
    MyLibrary.push(book);

    renderBookList();
    form.reset();
})

bookList.addEventListener('click', e =>{
    const target = e.target;
    const bookDiv = target.closest(".book");
    if(!bookDiv){
        return;
    }

    const bookId = bookDiv.dataset.id;

    if(target.classList.contains("status-button")){
        const book = MyLibrary.find(b => b.id === bookId);

        if(!book) return;

        if(target.classList.contains("status-button-completed")){
            book.status = "unread";
        } else if(target.classList.contains("status-button-reading")) {
            book.status = "completed"
        } else {
            target.classList.add("status-button-completed");
            book.status = "reading";
        }

        renderBookList();
    }

    if(target.classList.contains("remove-button")){
        const index = MyLibrary.findIndex(b => b.id === bookId);
        MyLibrary.splice(index, 1);
    }

    renderBookList();
})

