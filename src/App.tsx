import { useEffect, useState } from "react";
import LibrariesPage from "./pages/LibrariesPage";
import Layout from "./layout/Layout";
import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/Homepage";
import LibraryPage from "./pages/LibraryPage";

import img1 from "./assets/1.png";
import img2 from "./assets/2.png";
import img3 from "./assets/3.png";
import img4 from "./assets/4.png";
import img5 from "./assets/5.png";
import img6 from "./assets/6.png";
import img7 from "./assets/7.png";
import img8 from "./assets/8.png";
import img9 from "./assets/9.png";
import img10 from "./assets/10.png";
import Book from "./components/Book";

const data = [
    // { id: 1, name: "Laleh" },
    // { id: 2, name: "Robat" },
    {
        name: "Laleh",
        address: "Parvin st",
        books: [
            {
                id: "001",
                author: "Chinua Achebe",
                // country: "Nigeria",
                // image: img1,
                // language: "English",
                // link: "https://en.wikipedia.org/wiki/Things_Fall_Apart\n",
                pages: 209,
                title: "Things Fall Apart",
                year: 1958,
            },
            {
                id: "002",
                author: "Hans Christian Andersen",
                // country: "Denmark",
                image: img2,
                // language: "Danish",
                // link: "https://en.wikipedia.org/wiki/Fairy_Tales_Told_for_Children._First_Collection.\n",
                pages: 784,
                title: "Fairy tales",
                year: 1836,
            },
            {
                id: "003",
                author: "Dante Alighieri",
                // country: "Italy",
                image: img3,
                // language: "Italian",
                // link: "https://en.wikipedia.org/wiki/Divine_Comedy\n",
                pages: 928,
                title: "The Divine Comedy",
                year: 1315,
            },
            {
                id: "004",
                author: "Maureen Gallery Kovacs",
                // country: "Sumer and Akkadian Empire",
                image: img4,
                // language: "Akkadian",
                // link: "https://en.wikipedia.org/wiki/Epic_of_Gilgamesh\n",
                pages: 160,
                title: "The Epic Of Gilgamesh",
                year: -1700,
            },
            {
                id: "005",
                author: "Graham Ricardo",
                // country: "Achaemenid Empire",
                image: img5,
                // language: "Hebrew",
                // link: "https://en.wikipedia.org/wiki/Book_of_Job\n",
                pages: 176,
                title: "The Book Of Job",
                year: -600,
            },
            {
                id: "006",
                author: "Hanan Al-Shaykh",
                // country: "India/Iran/Iraq/Egypt/Tajikistan",
                image: img6,
                // language: "Arabic",
                // link: "https://en.wikipedia.org/wiki/One_Thousand_and_One_Nights\n",
                pages: 288,
                title: "One Thousand and One Nights",
                year: 1200,
            },
        ],
    },
    { name: "Robat", address: "Robat Dovom st" },
];

function App() {
    const [libraries, setLibraries] = useState([]);
    // const [removedIds, setRemoveIds] = useState([]);
    console.log("inja", libraries);
    useEffect(() => {
        console.log("useffect 1");
        const localLibraries = JSON.parse(localStorage.getItem("libraries"));
        const newLibraries = localLibraries?.length
            ? [...localLibraries]
            : [...libraries];
        // console.log({ newLibraries });
        setLibraries([...newLibraries]);
        return console.log("unmount 1");
    }, []);

    useEffect(() => {
        console.log("useffect 2");
        localStorage.setItem("libraries", JSON.stringify([...libraries]));
        return console.log("unmount 2");
    }, [libraries]);

    useEffect(() => {
        console.log("useEffect 3");
        return console.log("unmount 3");
    });

    const addHandler = library => {
        // console.log({ libraries });
        // console.log(event);
        const newLibraries = [...libraries];
        newLibraries.push(library);
        setLibraries(newLibraries);
        // const newData = {
        //     id: libraries.length
        //         ? removedIds.length
        //             ? [...removedIds].shift()
        //             : libraries[libraries.length - 1].id + 1
        //         : 1,
        //     name,
        // };
        // setRemoveIds(ids => ids.slice(1));
        // setLibraries(libraries =>
        //     [...libraries, newData].sort(({ id: id1 }, { id: id2 }) => id1 - id2)
        // );
    };

    const deleteHandler = index => {
        setLibraries(libraries => libraries.filter((library, i) => i !== index));
        // setLibraries(libraries =>
        //     libraries
        //         .filter(library => library.id !== id)
        //         .sort(({ id: id1 }, { id: id2 }) => id1 - id2)
        // );
        // setRemoveIds(ids => [...ids, id].sort((a, b) => a - b));
    };

    const editHandler = (library, index) => {
        // console.log({ library, index });
        const newLibraries = libraries.map((lib, i) =>
            i === index ? { ...lib, ...library } : lib
        );
        console.log(newLibraries);
        setLibraries([...newLibraries]);
    };

    const addBookHandler = (book, libraryId) => {
        console.log(libraries);
        console.log({ book });
        const newLibrary = { ...libraries[libraryId] };
        newLibrary.books && newLibrary.books.push(book);
        console.log({ newLibrary });
        const newLibraries = libraries.map((lib, i) =>
            i === +libraryId ? { ...lib, books: newLibrary.books || [book] } : lib
        );
        console.log(newLibraries);
        setLibraries(newLibraries);
    };

    const editBookHandler = (e, book, id, libraryId) => {
        e.preventDefault();
        const newLibrary = { ...libraries[libraryId] };
        newLibrary.books[id] = { ...book };
        setLibraries(libraries =>
            libraries.map((library, index) =>
                index === +libraryId ? newLibrary : library
            )
        );
    };

    const deleteBookHandler = (id, libraryId) => {
        console.log({ id, libraryId });
        const newLibrary = { ...libraries[libraryId] };
        newLibrary.books = newLibrary.books.filter((book, index) => id != index);
        setLibraries(libraries =>
            libraries.map((library, index) =>
                index === +libraryId ? newLibrary : library
            )
        );
    };
    // console.log({ libraries, removedIds });
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Navigate to="/libraries" replace />} />
                <Route
                    path="libraries"
                    element={
                        <LibrariesPage
                            data={libraries}
                            addHandler={addHandler}
                            deleteHandler={deleteHandler}
                        />
                    }
                />
                <Route
                    path="libraries/:id"
                    element={
                        <LibraryPage
                            libraries={libraries}
                            editHandler={editHandler}
                            addBookHandler={addBookHandler}
                        />
                    }
                />
                <Route
                    path="libraries/:libraryId/:id"
                    element={
                        <Book
                            libraries={libraries}
                            editBookHandler={editBookHandler}
                            deleteBookHandler={deleteBookHandler}
                        />
                    }
                />
            </Routes>
        </Layout>
    );
}

export default App;
