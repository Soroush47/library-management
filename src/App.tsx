import { useEffect } from "react";
import LibrariesPage from "./pages/LibrariesPage";
import Layout from "./layout/Layout";
import { Navigate, Route, Routes } from "react-router-dom";
import LibraryPage from "./pages/LibraryPage";
import BookPage from "./pages/BookPage";

import { useSelector } from "react-redux";
import { librarySelector } from "./app/store";

// const data = [
//     {
//         name: "Laleh",
//         address: "Parvin",
//         books: [
//             {
//                 id: "001",
//                 title: "Things Fall Apart",
//                 author: "Chinua Achebe",
//                 // country: "Nigeria",
//                 // image: img1,
//                 // language: "English",
//                 // link: "https://en.wikipedia.org/wiki/Things_Fall_Apart\n",
//                 year: 1958,
//                 pages: 209,
//             },
//             {
//                 id: "002",
//                 title: "Fairy tales",
//                 author: "Hans Christian Andersen",
//                 // country: "Denmark",
//                 image: img2,
//                 // language: "Danish",
//                 // link: "https://en.wikipedia.org/wiki/Fairy_Tales_Told_for_Children._First_Collection.\n",
//                 year: 1836,
//                 pages: 784,
//             },
//             {
//                 id: "003",
//                 title: "The Divine Comedy",
//                 author: "Dante Alighieri",
//                 // country: "Italy",
//                 image: img3,
//                 // language: "Italian",
//                 // link: "https://en.wikipedia.org/wiki/Divine_Comedy\n",
//                 year: 1315,
//                 pages: 928,
//             },
//         ],
//     },
//     {
//         name: "Central",
//         address: "Tohid",
//         books: [
//             {
//                 id: "001",
//                 title: "The Book Of Job",
//                 author: "Graham Ricardo",
//                 // country: "Achaemenid Empire",
//                 image: img5,
//                 // language: "Hebrew",
//                 // link: "https://en.wikipedia.org/wiki/Book_of_Job\n",
//                 year: -600,
//                 pages: 176,
//             },
//             {
//                 id: "002",
//                 title: "One Thousand and One Nights",
//                 author: "Hanan Al-Shaykh",
//                 // country: "India/Iran/Iraq/Egypt/Tajikistan",
//                 image: img6,
//                 // language: "Arabic",
//                 // link: "https://en.wikipedia.org/wiki/One_Thousand_and_One_Nights\n",
//                 year: 1200,
//                 pages: 288,
//             },
//         ],
//     },
//     {
//         name: "Pars",
//         address: "Tohid",
//         books: [
//             {
//                 id: "001",
//                 title: "The Epic Of Gilgamesh",
//                 author: "Maureen Gallery Kovacs",
//                 // country: "Sumer and Akkadian Empire",
//                 image: img4,
//                 // language: "Akkadian",
//                 // link: "https://en.wikipedia.org/wiki/Epic_of_Gilgamesh\n",
//                 year: -1700,
//                 pages: 160,
//             },
//         ],
//     },
// ];

function App() {
    const libraries = useSelector(librarySelector);

    useEffect(() => {
        console.log("useffect 2");
        localStorage.setItem("libraries", JSON.stringify([...libraries]));
        return console.log("unmount 2");
    }, [libraries]);


    const addBookHandler = (book, libraryId) => {
        const newLibrary = { ...libraries[libraryId] };
        newLibrary.books && newLibrary.books.push(book);
        const newLibraries = libraries.map((lib, i) =>
            i === +libraryId ? { ...lib, books: newLibrary.books || [book] } : lib
        );
        console.log(newLibraries);
        setLibraries(newLibraries);
    };

    const editBookHandler = (data, id, libraryId) => {
        const newLibrary = { ...libraries[libraryId] };
        newLibrary.books[id] = { ...data };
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

    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Navigate to="/libraries" replace />} />
                <Route
                    path="libraries"
                    element={
                        <LibrariesPage
                            data={libraries}
                        />
                    }
                />
                <Route
                    path="libraries/:id"
                    element={
                        <LibraryPage
                            libraries={libraries}
                            addBookHandler={addBookHandler}
                        />
                    }
                />
                <Route
                    path="libraries/:libraryId/:id"
                    element={
                        <BookPage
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
