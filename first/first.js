class Book {
  constructor(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
    this.available = true;
  }
}

class Library {
  constructor() {
    this.books = [];
  }

  addBook(book) {
    this.books.push(book);
  }

  borrowBook(title) {
    const book = this.books.find(b => b.title.toLowerCase() === title.toLowerCase());
    if (!book) return `No book called "${title}" was found.`;
    if (!book.available) return `"${book.title}" is already borrowed.`;
    book.available = false;
    return `You borrowed "${book.title}".`;
  }

  returnBook(title) {
    const book = this.books.find(b => b.title.toLowerCase() === title.toLowerCase());
    if (!book) return `No book called "${title}" was found.`;
    book.available = true;
    return `"${book.title}" has been returned. Thanks!`;
  }

  listAvailableBooks() {
    return this.books.filter(b => b.available);
  }
}

const myLibrary = new Library();
myLibrary.addBook(new Book("Things Fall Apart", "Chinua Achebe", 1958));
myLibrary.addBook(new Book("Half of a Yellow Sun", "Chimamanda Ngozi Adichie", 2006));
myLibrary.addBook(new Book("The Alchemist", "Paulo Coelho", 1988));

function renderBooks() {
  const tbody = document.getElementById("bookTableBody");
  tbody.innerHTML = "";

  myLibrary.books.forEach(book => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.year}</td>
      <td class="${book.available ? "available" : "unavailable"}">
        ${book.available ? "Available" : "Borrowed"}
      </td>
      <td>
        <button class="action-btn" onclick="handleToggle('${book.title}')">
          ${book.available ? "Borrow" : "Return"}
        </button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function handleToggle(title) {
  const book = myLibrary.books.find(b => b.title === title);
  const msg = book.available ? myLibrary.borrowBook(title) : myLibrary.returnBook(title);
  document.getElementById("message").textContent = msg;
  renderBooks();
}

function handleAddBook() {
  const title = document.getElementById("titleInput").value.trim();
  const author = document.getElementById("authorInput").value.trim();
  const year = document.getElementById("yearInput").value.trim();

  if (!title || !author || !year) {
    document.getElementById("message").textContent = "Please fill in all fields before adding a book.";
    return;
  }

  myLibrary.addBook(new Book(title, author, year));
  document.getElementById("titleInput").value = "";
  document.getElementById("authorInput").value = "";
  document.getElementById("yearInput").value = "";
  document.getElementById("message").textContent = `"${title}" was added to the library.`;
  renderBooks();
}

renderBooks();