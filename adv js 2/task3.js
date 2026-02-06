function Book(title, numofChapters, author, numofPages, publisher, numofCopies) {
    Book.totalBooks = (Book.totalBooks || 0) + 1;

    this.title = title;
    this.numofChapters = numofChapters;
    this.author = author;
    this.numofPages = numofPages;
    this.publisher = publisher;
    this.numofCopies = numofCopies;
}

Book.getTotalBooks = function() {
    return Book.totalBooks || 0;
};

function Box(height, width, length ) {
    this.height = height;
    this.width = width;
    this.length = length;

    var content = [];
    this.addBook = function(book) {
        if (!(book instanceof Book)) throw "Only Book objects allowed";
        content.push(book);
    };

    this.countBooks = function() {
        return content.length;
    };

    this.deleteBookByTitle = function(title) {
        for (var i = 0; i < content.length; i++) {
            if (content[i].title === title) {
                content.splice(i, 1);
                return true; 
            }
        }
        return false; 
    };
    this.getContent = function() {
        return content.slice();
    };
}

var box1 = new Box(30, 40, 50, "wood");

var book1 = new Book("JavaScript", 12, "Author A", 300, "Publisher X", 2);
var book2 = new Book("Python ", 10, "Author B", 250, "Publisher Y", 1);
var book3 = new Book("JavaScript", 12, "Author A", 300, "Publisher X", 1); 
box1.addBook(book1);
box1.addBook(book2);
box1.addBook(book3);

console.log("Number of books in box:", box1.countBooks()); 

box1.deleteBookByTitle("JavaScript");

console.log("Number of books after deletion:", box1.countBooks()); 

console.log("Total books created:", Book.getTotalBooks()); 
console.log(box1.getContent());
