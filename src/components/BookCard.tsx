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

type BookCardProps = {
    data: {
        title: string;
        author: string;
    };
    id: number;
    deleteHandler: (id: number) => void;
    children: React.ReactNode;
};

function BookCard({ data: { title, author }, id, deleteHandler }: BookCardProps) {
    const navigate = useNavigate();

    // console.log({ id, name });
    return (
        <Card className="bg-bg1 w-55 h-max rounded-sm border-none gap-14 py-4">
            <CardHeader className="justify-center">
                <img src="../no-image.png" alt="" className="w-52 rounded-xs" />
            </CardHeader>
            <CardContent>
                <CardTitle className="text-center mb-5">
                    <Link to={`${id}`} className="text-fg1">
                        {title}
                    </Link>
                </CardTitle>
                <CardDescription>
                    <p>{author}</p>
                </CardDescription>
            </CardContent>
            <CardFooter>
                <CardAction className="flex justify-between w-full">
                    <Button
                        variant="destructive"
                        size="icon"
                        onClick={() => deleteHandler(id)}
                    >
                        <img src="../delete.svg" className="w-6 pl-0.25" alt="" />
                    </Button>
                    <Button
                        variant="destructive"
                        size="icon"
                        onClick={() => navigate(`${id}`)}
                    >
                        <img src="../details.svg" className="w-6 " alt="" />
                    </Button>
                </CardAction>
            </CardFooter>
        </Card>
    );
}

export default BookCard;
