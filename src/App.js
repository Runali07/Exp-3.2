import { useState } from "react";
import BookCard from "./components/BookCard";
import BookForm from "./components/BookForm";
import SearchBar from "./components/SearchBar";

function App() {
  const [books, setBooks] = useState([
    { id: 1, title: "React Basics", author: "Dan Abramov" },
    { id: 2, title: "JavaScript Guide", author: "MDN" }
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const addBook = (book) => {
    setBooks([...books, book]);
  };

  const removeBook = (id) => {
    setBooks(books.filter(book => book.id !== id));
  };

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Library Management</h1>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <BookForm onAdd={addBook} />

      <div className="book-list">
        {filteredBooks.map(book => (
          <BookCard
            key={book.id}
            book={book}
            onRemove={removeBook}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
