import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

function NoteFound() {
    const navigate = useNavigate();
    return (
        <div className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 text-center">
            <div className="max-w-md space-y-4">
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">404</h1>
                <p className="text-base sm:text-lg text-muted-foreground">
                    Page Not Found!
                </p>
                <Button onClick={() => navigate("/")} className="w-full sm:w-auto">
                    Back to Home
                </Button>
            </div>
        </div>
    );
}

export default NoteFound;