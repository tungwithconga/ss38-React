import { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "./BookCard";
import BookForm from "./BookForm";
import Loading from "./Loading";

interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  category: string;
}

const API_URL = "http://localhost:8080/books";

export default function BookManager() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("title-asc");

  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    setLoading(true);
    const res = await axios.get(API_URL);
    setBooks(res.data);
    setLoading(false);
  };

  const addBook = async (book: Omit<Book, "id">) => {
    const res = await axios.post(API_URL, book);
    setBooks([...books, res.data]);
    setShowForm(false);
  };

  const updateBook = async (id: number, updated: Omit<Book, "id">) => {
    const res = await axios.put(`${API_URL}/${id}`, updated);
    setBooks(books.map((b) => (b.id === id ? res.data : b)));
    setEditingBook(null);
  };

  const confirmDelete = (id: number) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const deleteBook = async () => {
    if (deleteId !== null) {
      await axios.delete(`${API_URL}/${deleteId}`);
      setBooks(books.filter((b) => b.id !== deleteId));
    }
    setShowConfirm(false);
    setDeleteId(null);
  };

  const filteredBooks = books
    .filter(
      (b) =>
        (category === "All" || b.category === category) &&
        (b.title.toLowerCase().includes(search.toLowerCase()) ||
          b.author.toLowerCase().includes(search.toLowerCase()))
    )
    .sort((a, b) => {
      if (sort === "title-asc") return a.title.localeCompare(b.title);
      if (sort === "title-desc") return b.title.localeCompare(a.title);
      if (sort === "year-asc") return a.year - b.year;
      if (sort === "year-desc") return b.year - a.year;
      return 0;
    });

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("title-asc");
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4 flex items-center gap-2">
        📚 Book Library Manager
      </h1>

      <button
        onClick={() => setShowForm(true)}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
      >
        ADD BOOK
      </button>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title or author"
          className="border px-3 py-2 rounded w-1/3"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="All">Category: All</option>
          <option value="Science">Science</option>
          <option value="Novel">Novel</option>
          <option value="History">History</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="title-asc">Title A → Z</option>
          <option value="title-desc">Title Z → A</option>
          <option value="year-asc">Year ↑</option>
          <option value="year-desc">Year ↓</option>
        </select>

        <button
          onClick={clearFilters}
          className="border px-3 py-2 rounded bg-gray-100 hover:bg-gray-200"
        >
          CLEAR
        </button>
      </div>

      {loading ? (
        <Loading />
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onDelete={() => confirmDelete(book.id)}
              onEdit={() => setEditingBook(book)}
            />
          ))}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg w-[500px] p-6">
            <h2 className="text-xl font-bold mb-4">Add Book</h2>
            <BookForm onSubmit={addBook} onCancel={() => setShowForm(false)} />
          </div>
        </div>
      )}

      {editingBook && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg w-[500px] p-6">
            <h2 className="text-xl font-bold mb-4">Edit Book</h2>
            <BookForm
              initialData={editingBook}
              onSubmit={(data) => updateBook(editingBook.id, data)}
              onCancel={() => setEditingBook(null)}
            />
          </div>
        </div>
      )}

      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg w-[400px] p-6 text-center">
            <h2 className="text-lg font-bold mb-4">
              Bạn có chắc muốn xóa sách này?
            </h2>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded border"
              >
                Hủy
              </button>
              <button
                onClick={deleteBook}
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
