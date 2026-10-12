const myLibrary = [];

// function Book(title,author,pages,status){
//     this.id = crypto.randomUUID(); // generate unique id
//     this.title = title;
//     this.author = author;
//     this.pages = pages;
//     this.status = status;
// }

class Book {
    constructor(title, author, pages, status){
        this.id = crypto.randomUUID();
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.status = status;
    }
}

function addBookToLibrary(title,author,pages,status){
    myLibrary.push(new Book(title,author,pages,status));
}

function display(ind){
    const display = document.querySelector(".display");

    for(ind; ind < myLibrary.length; ind++){
        const book = myLibrary[ind];
        
        // Create new div with unique id but same class
        const bookCard = document.createElement("div");
        bookCard.classList.add("book");
        bookCard.id = book.id;
        
        // Content to display in div
        bookCard.textContent = `\nTitle : ${book.title}
        Author : ${book.author}
        Pages : ${book.pages}` 

        const status = document.createElement("p");
        status.textContent = `Status: ${book.status}`;

        const buttons = document.createElement("div");
        buttons.classList.add("book-options");
        
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener('click', () => {
            bookCard.remove();
        });
        buttons.appendChild(removeBtn);

        const toggle = document.createElement("button");
        toggle.textContent = "Toggle Status";
        toggle.addEventListener('click', () => {
            if (book.status === "Read") book.status = "Not Read";
            else book.status = "Read";
            
            status.textContent = `Status: ${book.status}`;
        })
        buttons.appendChild(toggle);

        bookCard.appendChild(status);
        bookCard.appendChild(buttons);
        
        // add in display class
        display.appendChild(bookCard);
    }
}

addBookToLibrary("Can't Hurt Me","David Goggins",328,"Read");
addBookToLibrary("Naruto","Masashi Kishimoto",14000,"Read");
addBookToLibrary("Death Note","Tsugumi Ohba", 2400, "Read");
display(0);

const addBtn = document.querySelector(".new");
const dialog = document.querySelector("dialog");

addBtn.addEventListener('click', (event) => {
    dialog.showModal();
});

const form = document.querySelector("form");

form.addEventListener('submit', (event) => {

    event.preventDefault();

    const formData = new FormData(form);

    const name = formData.get('book-name');
    const author = formData.get('author-name');
    const pages = formData.get('pages');
    const status = formData.get('status');

    const libLen = myLibrary.length;

    addBookToLibrary(name,author,pages,status);
    display(libLen);

    form.reset();

    dialog.close();
});