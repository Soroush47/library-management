import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import LibraryCard from "../components/LibraryCard";
import { LibraryBig, MapPin, Plus, Search } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addLibrary } from "@/features/lilbrarySlice";

function LibrariesPage({ data: libraries }) {
    const { register, handleSubmit, reset } = useForm();
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchedLibs, setSearchedLibs] = useState(libraries);
    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const modalForm = useRef(null);
    const [showRadio, setShowRadio] = useState(false);
    const radio = useRef(null);
    const dispatch = useDispatch();

    const addresses = new Set(libraries.map(lib => lib.address));
    const addressParam = searchParams.get("address");
    const filteredLibs = !addressParam
        ? [...searchedLibs]
        : searchedLibs.filter(lib => lib.address === addressParam);

    useEffect(() => {
        console.log("libraries useEffect");
        const clickHandler = e => {
            // console.log("Modal Closed1");
            // console.log(modalForm.current, { showModal }, e.target);
            !modalForm?.current?.contains(e.target) && setShowModal(false);
        };
        document.addEventListener("mouseup", clickHandler);
        return () => document.removeEventListener("mouseup", clickHandler);
    }, []);

    useEffect(() => {
        setSearchedLibs([...libraries]);
    }, [libraries]);

    // useEffect(() => {
    //     searchHandler();
    // }, [searchParams]);

    const onSubmit = library => {
        reset();
        dispatch(addLibrary(library))
        setShowModal(false);
    };

    const searchHandler = () => {
        const newLibraries = libraries.filter(lib =>
            lib.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())
        );
        setSearchedLibs(newLibraries);
    };

    const locationHandler = address => {
        searchParams.set("address", address);
        setSearchParams(searchParams);
    };

    const radioHandler = () => {
        if (showRadio) {
            searchParams.set("address", "");
            setSearchParams(searchParams);
        }
        setShowRadio(prevState => !prevState);
    };

    return (
        <>
            <div>
                <div className="flex justify-between items-center mb-50">
                    <search className="flex relative">
                        <Button variant="destructive" onClick={searchHandler}>
                            <Search className="text-bg1" strokeWidth={3} />
                        </Button>
                        <Input
                            type="search"
                            className="bg-fg1 border-none w-50 ml-1"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            onKeyUp={e => e.key === "Enter" && searchHandler()}
                        />
                        <MapPin
                            className="text-fg2 ml-10 hover:bg-bg1 rounded-sm p-1 "
                            size={40}
                            cursor="pointer"
                            onClick={radioHandler}
                        />
                        {showRadio && (
                            <div
                                className="flex flex-col bg-fg2 py-3 px-1 w-max rounded-sm absolute left-72 top-10"
                                ref={radio}
                            >
                                {[...addresses].map(address => (
                                    <label
                                        key={address}
                                        htmlFor={address}
                                        className="hover:bg-[#c16598ee] cursor-pointer rounded-sm pl-2 pr-8"
                                        onClick={() => locationHandler(address)}
                                    >
                                        <input
                                            type="radio"
                                            id={address}
                                            name="addresses"
                                            className="mr-2"
                                        />
                                        {address}
                                    </label>
                                ))}
                            </div>
                        )}
                    </search>
                    <div
                        className="relative cursor-pointer hover:bg-bg1 rounded-sm p-1 "
                        onClick={() => setShowModal(true)}
                        title="Add Library"
                    >
                        <Plus
                            className="bg-[#1e1e1e] text-fg2 rounded-2xl absolute left-7 top-7 p-1 "
                            size={20}
                            strokeWidth={4}
                        />
                        <LibraryBig className="text-fg2" size={38} />
                    </div>
                    {showModal && (
                        <div className="fixed top-0 left-0 w-full h-full backdrop-blur-sm flex justify-center items-center">
                            <form
                                onSubmit={handleSubmit(onSubmit)}
                                className="flex flex-col justify-center items-center bg-fg2 rounded-md w-1/5 h-80"
                                ref={modalForm}
                            >
                                <p className="text-bg1 mb-8 font-bold text-xl">
                                    Add New Library
                                </p>
                                <Input
                                    className="bg-fg1 border-none w-50 mb-2"
                                    {...register("name")}
                                    type="text"
                                    placeholder="Library Name"
                                />
                                <Input
                                    className="bg-fg1 border-none w-50 mb-2"
                                    {...register("address")}
                                    type="text"
                                    placeholder="Library Address"
                                />
                                <Button
                                    type="submit"
                                    variant="default"
                                    className="p-3 w-10 mt-8"
                                >
                                    <Plus className="text-fg2" />
                                </Button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
            <div className="grid grid-cols-4 gap-10 justify-items-center">
                {filteredLibs.map((lib, index) => (
                    <LibraryCard
                        // key={library.id}
                        key={index}
                        data={lib}
                        id={index}
                    />
                ))}
            </div>
        </>
    );
}

export default LibrariesPage;
