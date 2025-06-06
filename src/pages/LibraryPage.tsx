import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";

function LibraryPage({ libraries, editHandler, addBookHandler }) {
    const { id } = useParams();
    console.log({ libraries, id });
    const { name, address, books } = libraries.length
        ? libraries[id]
        : { name: "", address: "", books: [] };

    const book = {
        title: "",
        author: "",
        year: null,
        pages: null,
    };

    const {
        register: register1,
        handleSubmit: handleSubmit1,
        reset: reset1,
    } = useForm({
        defaultValues: {
            name,
            address,
        },
    });
    const {
        register: register2,
        handleSubmit: handleSubmit2,
        reset: reset2,
    } = useForm({
        defaultValues: {
            ...book,
        },
    });

    const navigate = useNavigate();

    useEffect(() => {
        console.log("libraryPage useEffect");
        return console.log("libraryPage unmount");
    }, []);

    const onSubmit1 = library => {
        // reset1();
        console.log({ library });
        editHandler(library, +id);
        navigate("/libraries");
    };

    const onSubmit2 = book => {
        reset2();
        addBookHandler(book, id);
    };

    const addHandler = e => {
        const name = e.target.name;
        const value = e.target.value;
        setBook(book => ({ ...book, [name]: value }));
    };
    return (
        <div>
            <p style={{ cursor: "pointer" }} onClick={() => navigate("/libraries")}>
                back
            </p>
            <p>{name}</p>
            <p>{address}</p>
            <h3>Edit</h3>
            <form onSubmit={handleSubmit1(onSubmit1)}>
                <Input
                    {...register1("name")}
                    type="text"
                    placeholder={"نام"}
                    // onChange={e => setLibrary({ ...library, name: e.target.value })}
                />
                <Input
                    {...register1("address")}
                    type="text"
                    placeholder={"آدرس"}
                    // onChange={e => setLibrary({ ...library, address: e.target.value })}
                />
                <Button type="submit" variant="default">
                    edit
                </Button>
            </form>
            <br />
            <h3>Books</h3>
            <ul>
                {books?.map((book, index) => (
                    <li key={index}>
                        <Link to={index.toString()}>{book.title}</Link>
                    </li>
                ))}
            </ul>
            <form onSubmit={handleSubmit2(onSubmit2)}>
                {Object.keys(book).map((item, index) => (
                    <Input
                        {...register2(`${item}`)}
                        key={index}
                        // name={item}
                        type="text"
                        placeholder={`${item[0]?.toUpperCase()}${item?.slice(1)}`}
                        // value={book[item] ?? ""}
                        // onChange={e => addHandler(e)}
                    />
                ))}
                <Button type="submit" variant="default">
                    add
                </Button>
            </form>
        </div>
    );
}

export default LibraryPage;
