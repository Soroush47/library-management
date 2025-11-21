import { createSlice } from "@reduxjs/toolkit";

// import img1 from "../assets/1.png";
import img2 from "../assets/2.png";
import img3 from "../assets/3.png";
import img4 from "../assets/4.png";
import img5 from "../assets/5.png";
import img6 from "../assets/6.png";
// import img7 from "../assets/7.png";
// import img8 from "../assets/8.png";
// import img9 from "../assets/9.png";
// import img10 from "../assets/10.png";

const libraries = [
    {
        name: "Laleh",
        address: "Parvin",
        books: [
            {
                id: "001",
                title: "Things Fall Apart",
                author: "Chinua Achebe",
                // country: "Nigeria",
                // image: img1,
                // language: "English",
                // link: "https://en.wikipedia.org/wiki/Things_Fall_Apart\n",
                year: 1958,
                pages: 209,
            },
            {
                id: "002",
                title: "Fairy tales",
                author: "Hans Christian Andersen",
                // country: "Denmark",
                image: img2,
                // language: "Danish",
                // link: "https://en.wikipedia.org/wiki/Fairy_Tales_Told_for_Children._First_Collection.\n",
                year: 1836,
                pages: 784,
            },
            {
                id: "003",
                title: "The Divine Comedy",
                author: "Dante Alighieri",
                // country: "Italy",
                image: img3,
                // language: "Italian",
                // link: "https://en.wikipedia.org/wiki/Divine_Comedy\n",
                year: 1315,
                pages: 928,
            },
        ],
    },
    {
        name: "Central",
        address: "Tohid",
        books: [
            {
                id: "001",
                title: "The Book Of Job",
                author: "Graham Ricardo",
                // country: "Achaemenid Empire",
                image: img5,
                // language: "Hebrew",
                // link: "https://en.wikipedia.org/wiki/Book_of_Job\n",
                year: -600,
                pages: 176,
            },
            {
                id: "002",
                title: "One Thousand and One Nights",
                author: "Hanan Al-Shaykh",
                // country: "India/Iran/Iraq/Egypt/Tajikistan",
                image: img6,
                // language: "Arabic",
                // link: "https://en.wikipedia.org/wiki/One_Thousand_and_One_Nights\n",
                year: 1200,
                pages: 288,
            },
        ],
    },
    {
        name: "Pars",
        address: "Tohid",
        books: [
            {
                id: "001",
                title: "The Epic Of Gilgamesh",
                author: "Maureen Gallery Kovacs",
                // country: "Sumer and Akkadian Empire",
                image: img4,
                // language: "Akkadian",
                // link: "https://en.wikipedia.org/wiki/Epic_of_Gilgamesh\n",
                year: -1700,
                pages: 160,
            },
        ],
    },
];


const localLibraries = JSON.parse(localStorage.getItem("libraries") ?? "[]");
const initialState = localLibraries?.length ? [...localLibraries] : [...libraries];

const librarySlice = createSlice({
    name: "addLibrary",
    initialState,
    reducers: {
        addLibrary: (state, action) => {
            state.push(action.payload);
        },
        deleteLibrary: (state, action) => {
            state.splice(action.payload, 1);
        },
        editLibrary: (state, action) => {
            state[action.payload.id] = {
                ...action.payload.library,
                books: state[action.payload.id].books,
            };
        },
        addBook: (state, action) => {
            const library = state[action.payload.id];
            library.books || (library.books = []);
            library.books.push(action.payload.book);
        },
        editBook: (state, action) => {
            const { data: book, id, libraryId } = action.payload;
            state[libraryId].books[id] = { ...book };
        },
        deleteBook: (state, action) => {
            state[action.payload.libraryId].books.splice(action.payload.bookId, 1);
        },
    },
});

export const { addLibrary, deleteLibrary, editLibrary, addBook, editBook, deleteBook } =
    librarySlice.actions;
export default librarySlice.reducer;
