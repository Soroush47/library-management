function Header() {
    return (
        <div className="bg-bg1 text-fg1 rounded-[10px] p-4 pr-1.5  flex items-center justify-between mb-80">
            <h1 className="text-[30px] font-bold">Library Management App</h1>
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
