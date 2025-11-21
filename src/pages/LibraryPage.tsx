import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";

import BookCard from "@/components/BookCard";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDispatch, useSelector } from "react-redux";
import { addBook, deleteBook, editLibrary } from "@/features/librarySlice";
import { librarySelector } from "@/app/store";

type Book = { title: string; author: string; year: string; pages: string };
type RouterParams = { id: string };

function LibraryPage() {
    const libraries = useSelector(librarySelector);
    const [showModal, setShowModal] = useState(false);
    // const modalForm = useRef(null);
    const modalForm = useRef<HTMLFormElement | null>(null);
    const { id } = useParams<RouterParams>()!;
    const dispatch = useDispatch();

    if (id === undefined) {
        return <h1>the ID is not allowed</h1>;
    }

    const { name, address, books } = libraries.length
        ? libraries[Number(id)]
        : { name: "", address: "", books: [] };

    const book = {
        title: "",
        author: "",
        year: "",
        pages: "",
    };

    const items: (keyof Book)[] = ["title", "author", "year", "pages"];

    const { register: register1, handleSubmit: handleSubmit1 } = useForm({
        defaultValues: {
            name,
            address,
        },
    });
    const {
        register: register2,
        handleSubmit: handleSubmit2,
        // reset: reset2,
    } = useForm({
        defaultValues: {
            ...book,
        },
    });

    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo({ top: 0 });
        console.log("library useEffect");
        const clickHandler = (e: Event) => {
            // console.log("Modal Closed1");
            // console.log(modalForm.current, { showModal }, e.target);
            // console.log("clickhandler", !modalForm?.current?.contains(e.target));
            !modalForm?.current?.contains(e.target as Node) && setShowModal(false);
        };
        document.addEventListener("mouseup", clickHandler);
        return () => document.removeEventListener("mouseup", clickHandler);
    }, []);

    const onSubmit1 = (library: { name: string; address: string }) => {
        // reset1();
        console.log({ library });
        dispatch(editLibrary({ library, id: +id }));
        // navigate("/libraries");
        setShowModal(false);
    };

    const onSubmit2 = (book: Book) => {
        // reset2();
        // addBook(book, id);
        dispatch(addBook({ book, id: +id }));
    };

    // const addHandler = e => {
    //     const name = e.target.name;
    //     const value = e.target.value;
    //     setBook(book => ({ ...book, [name]: value }));
    // };

    const deleteHandler = (bookId: number) => {
        console.log("deleteHandler");
        dispatch(deleteBook({ bookId, libraryId: id }));
    };

    return (
        <div>
            <Button
                type="button"
                variant="destructive"
                className="px-2"
                onClick={() => navigate(-1)}
            >
                <img src="../back.svg" className="w-6 text-fg1" alt="back" />
            </Button>
            <div className="mt-10">
                <p className="text-fg1 text-4xl text-center mb-15 font-bold">
                    {name} Library
                </p>
                <p className="text-fg1">
                    <span className="text-fg2 font-bold">Address:</span> {address}
                </p>
            </div>
            <Button
                onClick={() => setShowModal(true)}
                variant={"destructive"}
                className="mt-12 mb-30"
            >
                Edit
            </Button>
            {showModal && (
                <div className="fixed top-0 left-0 w-full h-full backdrop-blur-xs flex justify-center items-center">
                    <form
                        onSubmit={handleSubmit1(onSubmit1)}
                        className="flex flex-col gap-3 border-2 border-[#292929] bg-[#181818d3] w-min p-8 rounded-sm"
                        ref={modalForm}
                    >
                        <label htmlFor="name" className="text-bg-add font-bold w-max">
                            New Name:
                        </label>
                        <Input
                            {...register1("name")}
                            type="text"
                            placeholder={"Name"}
                            id="name"
                            className="bg-neutral-600 text-fg1 w-50  border-none"
                            // onChange={e => setLibrary({ ...library, name: e.target.value })}
                        />
                        <label htmlFor="address" className="text-bg-add font-bold w-max">
                            New Address:
                        </label>
                        <Input
                            {...register1("address")}
                            type="text"
                            placeholder={"Address"}
                            id="address"
                            className="bg-neutral-600 text-fg1 w-50  border-none"

                            // onChange={e => setLibrary({ ...library, address: e.target.value })}
                        />
                        <Button type="submit" variant="add" className="w-10 p-2.5">
                            <img src="../edit.svg" alt="edit" className="w-6" />
                        </Button>
                    </form>
                </div>
            )}
            <h3 className="text-fg1 text-2xl font-bold mb-10">Books</h3>
            <div className="grid grid-cols-4 gap-10 justify-items-center mb-20">
                {books?.map((book: Book, index: number) => (
                    <BookCard
                        key={index}
                        data={book}
                        id={index}
                        deleteHandler={deleteHandler}
                    >
                        <Link to={index.toString()}>{book.title}</Link>
                    </BookCard>
                ))}
            </div>
            <form
                onSubmit={handleSubmit2(onSubmit2)}
                className="flex flex-col items-center"
            >
                {items.map((item, index: number) => (
                    <Input
                        {...register2(item)}
                        key={index}
                        // name={item}
                        type="text"
                        placeholder={`${item[0]?.toUpperCase()}${item?.slice(1)}`}
                        className="bg-neutral-600 text-fg1 w-50  border-none mb-3"
                        // value={book[item] ?? ""}
                        // onChange={e => addHandler(e)}
                    />
                ))}
                <Button type="submit" variant="add" className="w-10 p-3.25">
                    <img src="../plus.svg" alt="" />
                </Button>
            </form>
        </div>
    );
}

export default LibraryPage;
