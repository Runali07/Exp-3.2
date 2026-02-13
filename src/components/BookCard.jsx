function BookCard({ book, onRemove }) {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p>Author: {book.author}</p>

      <button onClick={() => onRemove(book.id)}>
        Remove
      </button>
    </div>
  );
}
export default BookCard;
