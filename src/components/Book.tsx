import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "./ui/button";
import { NonBinary } from "lucide-react";

function Book({ libraries, editBookHandler, deleteBookHandler }) {
    const { libraryId, id } = useParams();
    const { title, author, year, pages } = libraries[libraryId].books[id];
    const [book, setBook] = useState({ title, author, year, pages });
    const navigate = useNavigate();

    const addHandler = e => {
        const name = e.target.name;
        const value = e.target.value;
        setBook(book => ({ ...book, [name]: value }));
    };

    return (
        <div>
            <p>Title: {title}</p>
            <p>Author: {author}</p>
            <p>Year: {year}</p>
            <p>Pages: {pages}</p>
            <form
                onSubmit={e => {
                    editBookHandler(e, book, id, libraryId);
                    navigate(`/libraries/${libraryId}`);
                }}
            >
                {Object.keys(book).map((item, index) => (
                    <input
                        key={index}
                        name={item}
                        type="text"
                        placeholder={`${item[0]?.toUpperCase()}${item?.slice(1)}`}
                        value={book[item] ?? ""}
                        onChange={e => addHandler(e)}
                    />
                ))}
                <Button type="submit" variant="default">
                    edit
                </Button>
                <Button
                    onClick={() => {
                        deleteBookHandler(id, libraryId);
                        navigate(`/libraries/${libraryId}`);
                    }}
                    variant="destructive"
                >
                    delete
                </Button>
            </form>
        </div>
    );
}

export default Book;
