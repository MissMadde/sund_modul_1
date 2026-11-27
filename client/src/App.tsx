import { useEffect, useState } from "react";
import axios from "axios";
import { z } from "zod";
import { bookFormSchema } from "./schemas";

type Book = {
  id: number;
  title: string;
  genre: string;
  published_year: number;
  author_id: number;
  Author?: { name: string };
};

type Author = {
  id: number;
  name: string;
};

type FieldErrors = {
  title?: string[];
  genre?: string[];
  published_year?: string[];
  author_id?: string[];
};

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);

  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [publishedYear, setPublishedYear] = useState("");
  const [authorId, setAuthorId] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const [deleteError, setDeleteError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editGenre, setEditGenre] = useState("");
  const [editPublishedYear, setEditPublishedYear] = useState("");
  const [editAuthorId, setEditAuthorId] = useState("");
  const [editFieldErrors, setEditFieldErrors] = useState<FieldErrors>({});

  const fetchBooks = async () => {
    const response = await axios.get<Book[]>("http://localhost:3002/books");
    setBooks(response.data);
  };

  const fetchAuthors = async () => {
    const response = await axios.get<Author[]>("http://localhost:3002/authors");
    setAuthors(response.data);
  };

  useEffect(() => {
    fetchBooks();
    fetchAuthors();
  }, []);

  const startEditing = (book: Book) => {
    setEditingId(book.id);
    setEditTitle(book.title);
    setEditGenre(book.genre ?? "");
    setEditPublishedYear(String(book.published_year ?? ""));
    setEditAuthorId(String(book.author_id ?? ""));
    setEditFieldErrors({});
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditFieldErrors({});
  };

  const handlePost = async (event: React.FormEvent) => {
    event.preventDefault();

    const result = bookFormSchema.safeParse({
      title,
      genre,
      published_year: publishedYear,
      author_id: authorId,
    });

    if (!result.success) {
      const flattened = z.flattenError(result.error);
      setFieldErrors(flattened.fieldErrors);
      return;
    }

    setFieldErrors({});

    await axios.post("http://localhost:3002/books", result.data);
    await fetchBooks();

    setTitle("");
    setGenre("");
    setPublishedYear("");
    setAuthorId("");
  };

  const handleSaveEdit = async (event: React.FormEvent, id: number) => {
    event.preventDefault();

    const result = bookFormSchema.safeParse({
      title: editTitle,
      genre: editGenre,
      published_year: editPublishedYear,
      author_id: editAuthorId,
    });

    if (!result.success) {
      const flattened = z.flattenError(result.error);
      setEditFieldErrors(flattened.fieldErrors);
      return;
    }

    setEditFieldErrors({});

    await axios.put(`http://localhost:3002/books/${id}`, result.data);
    await fetchBooks();
    setEditingId(null);
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this book?",
    );
    if (!confirmed) {
      return;
    }

    setDeleteError(null);

    try {
      await axios.delete(`http://localhost:3002/books/${id}`);
      setBooks((prevBooks) => prevBooks.filter((book) => book.id !== id));
    } catch (error: unknown) {
      if (
        axios.isAxiosError(error) &&
        typeof error.response?.data === "string"
      ) {
        setDeleteError(error.response.data);
      } else {
        setDeleteError("Could not delete book.");
      }
    }
  };

  return (
    <main>
      <h1>Library</h1>
      <p>{books.length} books in the library</p>

      <section>
        <h2>Add a book</h2>
        <form onSubmit={handlePost} noValidate>
          <div>
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            {fieldErrors.title?.[0] && <p>{fieldErrors.title[0]}</p>}
          </div>

          <div>
            <label htmlFor="genre">Genre</label>
            <input
              id="genre"
              type="text"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
            />
            {fieldErrors.genre?.[0] && <p>{fieldErrors.genre[0]}</p>}
          </div>

          <div>
            <label htmlFor="publishedYear">Published year</label>
            <input
              id="publishedYear"
              type="number"
              value={publishedYear}
              onChange={(e) => setPublishedYear(e.target.value)}
            />
            {fieldErrors.published_year?.[0] && (
              <p>{fieldErrors.published_year[0]}</p>
            )}
          </div>

          <div>
            <label htmlFor="authorId">Author</label>
            <select
              id="authorId"
              value={authorId}
              onChange={(e) => setAuthorId(e.target.value)}
            >
              <option value="">-- Choose an author --</option>
              {authors.map((author) => (
                <option key={author.id} value={author.id}>
                  {author.name}
                </option>
              ))}
            </select>
            {fieldErrors.author_id?.[0] && <p>{fieldErrors.author_id[0]}</p>}
          </div>

          <button type="submit">Add book</button>
        </form>
      </section>

      <section>
        <h2>Books</h2>
        {deleteError && <p>{deleteError}</p>}
        <ul>
          {books.map((book) => (
            <li key={book.id}>
              {editingId === book.id ? (
                <form onSubmit={(e) => handleSaveEdit(e, book.id)} noValidate>
                  <div>
                    <label htmlFor={`edit-title-${book.id}`}>Title</label>
                    <input
                      id={`edit-title-${book.id}`}
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />
                    {editFieldErrors.title?.[0] && (
                      <p>{editFieldErrors.title[0]}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={`edit-genre-${book.id}`}>Genre</label>
                    <input
                      id={`edit-genre-${book.id}`}
                      type="text"
                      value={editGenre}
                      onChange={(e) => setEditGenre(e.target.value)}
                    />
                    {editFieldErrors.genre?.[0] && (
                      <p>{editFieldErrors.genre[0]}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={`edit-year-${book.id}`}>
                      Published year
                    </label>
                    <input
                      id={`edit-year-${book.id}`}
                      type="number"
                      value={editPublishedYear}
                      onChange={(e) => setEditPublishedYear(e.target.value)}
                    />
                    {editFieldErrors.published_year?.[0] && (
                      <p>{editFieldErrors.published_year[0]}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={`edit-author-${book.id}`}>Author</label>
                    <select
                      id={`edit-author-${book.id}`}
                      value={editAuthorId}
                      onChange={(e) => setEditAuthorId(e.target.value)}
                    >
                      <option value="">-- Choose an author --</option>
                      {authors.map((author) => (
                        <option key={author.id} value={author.id}>
                          {author.name}
                        </option>
                      ))}
                    </select>
                    {editFieldErrors.author_id?.[0] && (
                      <p>{editFieldErrors.author_id[0]}</p>
                    )}
                  </div>

                  <button type="submit">Save</button>
                  <button type="button" onClick={cancelEditing}>
                    Cancel
                  </button>
                </form>
              ) : (
                <>
                  {book.title} by {book.Author?.name ?? "Unknown author"} (
                  {book.published_year}){" "}
                  <button type="button" onClick={() => startEditing(book)}>
                    Edit
                  </button>{" "}
                  <button type="button" onClick={() => handleDelete(book.id)}>
                    Delete
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Authors</h2>
        <ul>
          {authors.map((author) => (
            <li key={author.id}>{author.name}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;
