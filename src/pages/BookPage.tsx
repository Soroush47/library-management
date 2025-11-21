import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, Trash2 } from "lucide-react";
import { SubmitHandler, useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import { librarySelector } from "@/app/store";
import { deleteBook, editBook } from "@/features/librarySlice";

const bookSchema = z.object({
    title: z.string().min(1, "Title is required"),
    author: z.string().min(1, "Author is required"),
    year: z
        .string()
        .min(4, "The year must be 4 digits")
        .max(4, "The year must be 4 digits"),
    pages: z.string().min(1, "Pages must be greater than 0"),
});

type FormFields = z.infer<typeof bookSchema>;

type RouterParams = { libraryId: string; id: string };

function BookPage() {
    const libraries = useSelector(librarySelector);
    const dispatch = useDispatch();
    const { libraryId, id } = useParams<RouterParams>()!;
    const navigate = useNavigate();
    if (libraryId === undefined || id === undefined)
        return <h1>params are not allowed</h1>;
    const bookItems = libraries[Number(libraryId)]?.books[Number(id)] ?? {
        title: "",
        author: "",
        year: "",
        pages: "",
    };
    const [book, setBook] = useState({ ...bookItems });
    // console.log({ book });
    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
    } = useForm<FormFields>({
        resolver: zodResolver(bookSchema),
        defaultValues: { ...book },
    });

    const fields: (keyof FormFields)[] = ["title", "author", "year", "pages"];
    useEffect(() => {
        window.scrollTo({ top: 0 });
        console.log("book useEffect");
        setBook({ ...bookItems });
        console.log(bookItems);
        // const fields: Array<keyof FormFields> = ["title", "author", "year", "pages"];

        for (let key of fields) {
            setValue(key, bookItems[key]);
            console.log({ key });
            // console.log({ key: bookItems[key] });
        }
    }, [libraries[Number(libraryId)]?.books[Number(id)]]);

    const onSubmit: SubmitHandler<FormFields> = data => {
        console.log({ data });
        dispatch(editBook({ data, id, libraryId }));
        // editBook(data, id, libraryId);
        navigate(`/libraries/${libraryId}`);
    };

    const deleteBookHandler = (id: string, libraryId: string) => {
        dispatch(deleteBook({ id, libraryId }));
        navigate(`/libraries/${libraryId}`);
    };
    console.log(errors);

    return (
        <div>
            <Button
                type="button"
                variant="destructive"
                className="px-2 mb-10"
                onClick={() => navigate(-1)}
            >
                <img src="../../back.svg" className="w-6 text-fg1" alt="back" />
            </Button>
            <div className="flex justify-between justify-self-center items-center w-9/10">
                <div>
                    {Object.keys(book).map(
                        (item, index) =>
                            item !== "id" &&
                            item !== "image" && (
                                <p className="text-fg1 text-xl mb-3" key={index}>
                                    <span className="text-fg2 font-bold">
                                        {item[0].toUpperCase() + item.slice(1) + ":"}
                                    </span>{" "}
                                    {book[item]}
                                </p>
                            )
                    )}
                    <Button
                        onClick={() => deleteBookHandler(id, libraryId)}
                        variant="destructive"
                        className="mt-10"
                    >
                        <Trash2 />
                    </Button>
                </div>
                <img src="/no-image.png" alt="" className="w-70 rounded-md" />
            </div>
            <fieldset className="border border-bg-add w-max justify-self-center p-3 rounded-sm mt-20">
                <legend className="text-bg-add bg-bg2 w-10 flex justify-center">
                    Edit
                </legend>
                <form onSubmit={handleSubmit(onSubmit)} className="mt-5">
                    {fields.map((fieled, index) => (
                        // fieled !== "id" &&
                        // fieled !== "image" && (
                        <Input
                            {...register(fieled)}
                            key={index}
                            type={
                                fieled === "title"
                                    ? "text"
                                    : fieled === "author"
                                    ? "text"
                                    : "number"
                            }
                            placeholder={`${fieled[0]?.toUpperCase()}${fieled?.slice(1)}`}
                            // value={book[fieled] ?? ""}
                            className="bg-neutral-600 text-fg1 w-50  border-none mb-3"
                        />
                    ))}
                    <Button type="submit" variant="add" className="mt-5">
                        <Pencil />
                    </Button>
                </form>
            </fieldset>
        </div>
    );
}

export default BookPage;
