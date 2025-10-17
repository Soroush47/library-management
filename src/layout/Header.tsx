import { useNavigate } from "react-router-dom";

function Header() {
    const navigate = useNavigate();
    return (
        <div className="bg-bg1 text-fg1 rounded-[10px] p-4 pr-1.5  flex items-center justify-between mb-35">
            <h1 className="text-[30px] font-bold cursor-pointer" onClick={() => navigate("/")}>
                Library Management App
            </h1>
            <p className="mr-4">
                {/* <a
                    href="https://github.com/Soroush47"
                    {...stylex.props(styles.a, styles[`${theme}Icon`])}
                > */}
                <a
                    href="https://github.com/Soroush47"
                    className="text-fg2 mr-1 font-bold"
                >
                    My Github
                </a>
                | React.js App
                {/* <img
                    // {...stylex.props(styles.img)}
                    src={images[`${theme}Theme`]}
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                /> */}
            </p>
        </div>
    );
}

export default Header;
