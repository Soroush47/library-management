import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, Trash2 } from "lucide-react";
import { SubmitHandler, useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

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

function BookPage({ libraries, editBookHandler, deleteBookHandler }) {
    const { libraryId, id } = useParams();
    const navigate = useNavigate();
    const bookItems = libraries[libraryId]?.books[id] ?? {
        title: "",
        author: "",
        year: "",
        pages: "",
    };
    const [book, setBook] = useState({ ...bookItems });
    console.log({ book });
    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
    } = useForm<FormFields>({
        resolver: zodResolver(bookSchema),
        defaultValues: { ...book },
    });

    useEffect(() => {
        window.scrollTo({ top: 0 });
        console.log("book useEffect");
        setBook({ ...bookItems });
        for (let key of Object.keys(bookItems)) {
            setValue(key, bookItems[key]);
            console.log({ key: bookItems[key] });
        }
    }, [libraries[libraryId]?.books[id]]);

    const onSubmit: SubmitHandler<FormFields> = data => {
        console.log({ data });
        editBookHandler(data, id, libraryId);
        navigate(`/libraries/${libraryId}`);
    };

    console.log(errors);

    const addHandler = e => {
        const name = e.target.name;
        const value = e.target.value;
        setBook(book => ({ ...book, [name]: value }));
    };
    console.log({ book });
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
                    {Object.keys(book).map((item, index) => (
                        item !== "id" && item !== "image" && <p className="text-fg1 text-xl mb-3" key={index}>
                            <span className="text-fg2 font-bold">
                                {item[0].toUpperCase() + item.slice(1) + ":"}
                            </span>{" "}
                            {book[item]}
                        </p>
                    ))}
                    <Button
                        onClick={() => {
                            deleteBookHandler(id, libraryId);
                            navigate(`/libraries/${libraryId}`);
                        }}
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
                    {Object.keys(book).map((item, index) => (
                         item !== "id" && item !== "image" && <Input
                            {...register(item)}
                            key={index}
                            type={
                                item === "title"
                                    ? "text"
                                    : item === "author"
                                    ? "text"
                                    : "number"
                            }
                            placeholder={`${item[0]?.toUpperCase()}${item?.slice(1)}`}
                            // value={book[item] ?? ""}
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
