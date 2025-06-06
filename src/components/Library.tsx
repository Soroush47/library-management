import { Link } from "react-router-dom";
import { Button } from "./ui/button";

function Library({ data: { name }, id, deleteHandler }) {
    // console.log({ id, name });
    return (
        <li className="bg-bg1 w-35 h-70 rounded-sm flex flex-col items-center justify-between p-3">
            <img src="no-image.png" alt="" className="w-25 rounded-xs mb-4" />
            <Link to={`/libraries/${id}`} className="text-fg1">
                کتابخانه {name}
            </Link>
            <Button variant="destructive" size="icon" onClick={() => deleteHandler(id)}>
                <img src="delete.svg" className="w-6 text-fg1" alt="" />
            </Button>
        </li>
    );
}

export default Library;
