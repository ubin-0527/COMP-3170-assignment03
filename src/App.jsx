import { useState } from "react";
import books from "../data/books.json";

function App() {
    const [booksList, setBooksList] = useState(books);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedBookIndex, setSelectedBookIndex] = useState(null);

    const handleAddClick = () => {
        setIsModalOpen(true);
    };

    const handleModalClose = () => {
        setIsModalOpen(false);
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        setIsModalOpen(false);
        // Form submission does nothing for now as requested
    };

    const handleRemoveBook = (index) => {
        setBooksList(booksList.filter((_, i) => i !== index));
        if (selectedBookIndex === index) {
            setSelectedBookIndex(null);
        } else if (selectedBookIndex > index) {
            setSelectedBookIndex(selectedBookIndex - 1);
        }
    };

    const handleBookClick = (index) => {
        if (selectedBookIndex === index) {
            setSelectedBookIndex(null);
        } else {
            setSelectedBookIndex(index);
        }
    };

    return (
        <div className="catalog">
            <Add text="+ Add New" onClick={handleAddClick}></Add>
            <div className="bookList">
                {booksList.map((book, index) => (
                    <Book
                        key={index}
                        index={index}
                        cover={book.image}
                        author={book.title}
                        link={book.url}
                        isSelected={selectedBookIndex === index}
                        onRemove={handleRemoveBook}
                        onClick={handleBookClick}
                    />
                ))}
            </div>
            {isModalOpen && (
                <Modal onClose={handleModalClose} onSubmit={handleFormSubmit} />
            )}
        </div>
    );
}

function Book(props) {
    const handleRemoveClick = (e) => {
        e.stopPropagation();
        props.onRemove(props.index);
    };

    const handleContainerClick = () => {
        props.onClick(props.index);
    };

    return (
        <div
            className={`book-container ${props.isSelected ? "selected" : ""}`}
            onClick={handleContainerClick}
        >
            <button className="remove-button" onClick={handleRemoveClick}>
                ×
            </button>
            <a href={props.link} target="_blank" rel="noopener noreferrer">
                <img src={props.cover} alt={`${props.author}'s book cover`} />
            </a>
            <p>{props.author}</p>
        </div>
    );
}

function Add(props) {
    return (
        <button className="add-button" onClick={props.onClick}>
            {props.text}
        </button>
    );
}

function Modal(props) {
    return (
        <div className="modal-overlay" onClick={props.onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Add New Book</h2>
                    <button className="modal-close" onClick={props.onClose}>
                        ×
                    </button>
                </div>
                <form onSubmit={props.onSubmit}>
                    <div className="form-group">
                        <label htmlFor="title">Title:</label>
                        <input type="text" id="title" name="title" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="author">Author:</label>
                        <input type="text" id="author" name="author" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="publisher">Publisher:</label>
                        <input
                            type="text"
                            id="publisher"
                            name="publisher"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="publicationYear">Publication Year:</label>
                        <input
                            type="number"
                            id="publicationYear"
                            name="publicationYear"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="language">Language:</label>
                        <input
                            type="text"
                            id="language"
                            name="language"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="pages">Pages:</label>
                        <input
                            type="number"
                            id="pages"
                            name="pages"
                            required
                        />
                    </div>
                    <div className="form-actions">
                        <button type="submit" className="submit-button">
                            Submit
                        </button>
                        <button
                            type="button"
                            className="cancel-button"
                            onClick={props.onClose}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default App;
