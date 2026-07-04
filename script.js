const bookForm = document.getElementById("book-form");
const bookId = document.getElementById("book-id");
const bookTitle = document.getElementById("book-title");
const bookAuthor = document.getElementById("book-author");
const bookStatus = document.getElementById("book-status");

const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const formTitle = document.getElementById("form-title");

const bookList = document.getElementById("book-list");
const searchInput = document.getElementById("search-input");


// Load Books from LocalStorage
let books = JSON.parse(localStorage.getItem("books")) || [];


// Save Books
function saveBooks() {
    localStorage.setItem("books", JSON.stringify(books));
}


// Display Books
function displayBooks(bookArray = books) {

    bookList.innerHTML = "";

  if (bookArray.length === 0) {
    bookList.innerHTML = `
        <tr>
            <td colspan="4" class="no-books">
                 No books found in the library database.
            </td>
        </tr>
    `;
    return;
}

    bookArray.forEach((book) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${book.title}</td>
            <td>${book.author}</td>

            <td>
                <span class="status-pill ${book.status.toLowerCase()}">
                    ${book.status}
                </span>
            </td>

            <td style="text-align:right;">
                <button class="op-btn edit-action"
                    onclick="editBook(${book.id})">
                    Edit
                </button>

                <button class="op-btn delete-action"
                    onclick="deleteBook(${book.id})">
                    Delete
                </button>
            </td>
        `;

        bookList.appendChild(row);
    });

}

// Add / Update Book
bookForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const title = bookTitle.value.trim();
    const author = bookAuthor.value.trim();
    const status = bookStatus.value;

    if (title === "" || author === "") {
        alert("Please fill all fields.");
        return;
    }

    // Edit Existing Book
    if (bookId.value !== "") {

        const id = Number(bookId.value);

        const index = books.findIndex(book => book.id === id);

        books[index] = {
            id,
            title,
            author,
            status
        };

        exitEditMode();

    } else {

        // Add New Book
        books.push({
            id: Date.now(),
            title,
            author,
            status
        });

    }

    saveBooks();
    displayBooks();

    bookForm.reset();

});


// Edit Book
function editBook(id) {

    const book = books.find(book => book.id === id);

    bookId.value = book.id;
    bookTitle.value = book.title;
    bookAuthor.value = book.author;
    bookStatus.value = book.status;

    formTitle.textContent = "✏ Edit Book";
    submitBtn.textContent = "Update Book";

    cancelBtn.classList.remove("hidden");

}


// Cancel Edit
cancelBtn.addEventListener("click", function () {

    exitEditMode();

});


// Exit Edit Mode
function exitEditMode() {

    bookForm.reset();

    bookId.value = "";

    formTitle.textContent = "📥 Add New Book";

    submitBtn.textContent = "Add Book";

    cancelBtn.classList.add("hidden");

}


// Delete Book
function deleteBook(id) {

    const confirmDelete = confirm("Delete this book?");

    if (!confirmDelete) return;

    books = books.filter(book => book.id !== id);

    saveBooks();

    displayBooks();

}


// Search Books
searchInput.addEventListener("input", function () {

    const keyword = searchInput.value.toLowerCase();

    const filteredBooks = books.filter(book =>

        book.title.toLowerCase().includes(keyword) ||
        book.author.toLowerCase().includes(keyword)

    );

    displayBooks(filteredBooks);

});

// Initial Display
displayBooks();