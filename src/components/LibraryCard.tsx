import { Link, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "./ui/card";
import { useDispatch } from "react-redux";
import { deleteLibrary } from "@/features/librarySlice";
// import { TableOfContents } from "lucide-react";

type LibraryCarsProps = {
    data: {
        name: string;
        address: string;
    };
    id: number;
};

function LibraryCard({ data: { name, address }, id }: LibraryCarsProps) {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    return (
        <Card className="bg-bg1 w-55 h-max rounded-sm border-none gap-14 py-4">
            <CardHeader className="justify-center">
                <img src="no-image.png" alt="" className="w-52 rounded-xs" />
            </CardHeader>
            <CardContent>
                <CardTitle className="text-center mb-5">
                    <Link to={id.toString()} className="text-fg1">
                        {name} Library
                    </Link>
                </CardTitle>
                <CardDescription>
                    <p>{address}</p>
                </CardDescription>
            </CardContent>
            <CardFooter>
                <CardAction className="flex justify-between w-full">
                    <Button
                        variant="destructive"
                        size="icon"
                        onClick={() => dispatch(deleteLibrary(id))}
                    >
                        <img src="delete.svg" className="w-6 pl-0.25" alt="" />
                    </Button>
                    <Button
                        variant="destructive"
                        size="icon"
                        onClick={() => navigate(id.toString())}
                    >
                        <img src="details.svg" className="w-6 " alt="" />
                    </Button>
                </CardAction>
            </CardFooter>
        </Card>
    );
}

export default LibraryCard;
