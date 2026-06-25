const myLibrary = [];

function Book(title,author,pages,status){
    this.id = crypto.randomUUID(); // generate unique id
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.status = status;
}


function addBookToLibrary(title,author,pages,status){
    myLibrary.push(new Book(title,author,pages,status));
}

function display(){
    const display = document.querySelector(".display");

    for(let i = 0; i < myLibrary.length; i++){
        const book = myLibrary[i];
        
        // Create new div with unique id but same class
        const bookCard = document.createElement("div");
        bookCard.classList.add("book");
        bookCard.id = book.id;

        // Content to display in div
        bookCard.textContent = `\nTitle : ${book.title}
        Author : ${book.author}
        Pages : ${book.pages}
        Status : ${book.status}`
        
        // add in display class
        display.appendChild(bookCard);
    }
}

addBookToLibrary("Monster","Urasawa",155,"Read");
addBookToLibrary("Death Note", "Ohba", 74, "Not Read");
display();