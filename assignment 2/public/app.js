const form = document.getElementById('book-form');
const formTitle = document.getElementById('form-title');
const bookIdInput = document.getElementById('book-id');
const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const genreInput = document.getElementById('genre');
const yearInput = document.getElementById('year');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const messageEl = document.getElementById('message');
const booksTbody = document.getElementById('books-tbody');
const bookCountEl = document.getElementById('book-count');

function showMessage(text, isError = false) {
  messageEl.textContent = text;
  messageEl.className = isError ? 'message error' : 'message';
}

function resetForm() {
  form.reset();
  bookIdInput.value = '';
  formTitle.textContent = 'Add a New Book';
  submitBtn.textContent = 'Add Book';
  cancelBtn.classList.add('hidden');
}

async function fetchBooks() {
  const res = await fetch('/books');
  const books = await res.json();

  bookCountEl.textContent = `${books.length} ${books.length === 1 ? 'book' : 'books'}`;
  booksTbody.innerHTML = '';

  books.forEach((book) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${book.id}</td>
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.genre}</td>
      <td>${book.year}</td>
      <td class="row-actions">
        <button class="edit-btn" onclick='startEdit(${JSON.stringify(book)})'>Edit</button>
        <button class="delete-btn" onclick="deleteBook(${book.id})">Delete</button>
      </td>
    `;
    booksTbody.appendChild(tr);
  });
}

function startEdit(book) {
  bookIdInput.value = book.id;
  titleInput.value = book.title;
  authorInput.value = book.author;
  genreInput.value = book.genre;
  yearInput.value = book.year;
  formTitle.textContent = `Edit Book #${book.id}`;
  submitBtn.textContent = 'Update Book';
  cancelBtn.classList.remove('hidden');
  titleInput.focus();
}

async function deleteBook(id) {
  const res = await fetch(`/books/${id}`, { method: 'DELETE' });
  const data = await res.json();

  if (!res.ok) {
    showMessage(data.error || 'Failed to delete book.', true);
    return;
  }

  showMessage(`Deleted book #${id}.`);
  fetchBooks();
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const payload = {
    title: titleInput.value.trim(),
    author: authorInput.value.trim(),
    genre: genreInput.value.trim(),
    year: Number(yearInput.value),
  };

  const id = bookIdInput.value;
  const url = id ? `/books/${id}` : '/books';
  const method = id ? 'PUT' : 'POST';

  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) {
    showMessage(data.error || 'Operation failed.', true);
    return;
  }

  showMessage(id ? `Updated book #${id}.` : 'Added new book successfully!');
  resetForm();
  fetchBooks();
});

cancelBtn.addEventListener('click', resetForm);

// Load books on page start
fetchBooks();
