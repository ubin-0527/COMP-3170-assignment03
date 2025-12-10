import books from "../data/books.json";

function App() {
    return (
        <div className="catalog">
            <Add text="+ Add New"></Add>
            <div className="bookList">
                {books.map((book, index) => (
                    <Book
                        key={index}
                        cover={book.image} // Map `image` to `cover`
                        author={book.title} // Use `title` as a substitute for `author`
                        link={book.url} // Map `url` to `link`
                    />
                ))}
            </div>
        </div>
    );
}

function Book(props) {
    return (
        <div className="book-container">
            <a href={props.link} target="_blank" rel="noopener noreferrer">
                <img src={props.cover} alt={`${props.author}'s book cover`} />
            </a>
            <p>{props.author}</p>
        </div>
    );
}

function Add(props) {
    return <button className="add-button">{props.text}</button>;
}

export default App;
