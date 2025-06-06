import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import Library from "../components/Library";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function LibrariesPage({ data: libraries, addHandler, deleteHandler }) {
    const { register, handleSubmit, reset } = useForm();
    // console.log(libraries);
    useEffect(() => {
        console.log("libraries useEffect");
    }, []);

    const onSubmit = library => {
        console.log({ library });
        reset();
        addHandler(library);
    };
    return (
        <>
            <ul className="grid grid-cols-4 gap-y-10 justify-items-center">
                {libraries.map((lib, index) => (
                    <Library
                        // key={library.id}
                        key={index}
                        data={lib}
                        id={index}
                        deleteHandler={deleteHandler}
                    />
                ))}
            </ul>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Input
                    className="bg-cyan-800/10 w-50 mb-2"
                    {...register("name")}
                    type="text"
                    placeholder="Library Name"
                />
                <Input
                    className="bg-cyan-800/10 w-50 mb-2"
                    {...register("address")}
                    type="text"
                    placeholder="Library Address"
                />
                <Button type="submit" variant="default">
                    +
                </Button>
            </form>
        </>
    );
}

export default LibrariesPage;
