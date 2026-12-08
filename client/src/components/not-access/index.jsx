import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

function UnAuthorized() {
    const navigate = useNavigate();
    return (
        <div className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 text-center">
            <div className="max-w-md space-y-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Access Denied</h1>
                <p className="text-sm sm:text-base text-muted-foreground">
                    You do not have permission to view this page.
                </p>
                <Button onClick={() => navigate("/")} className="w-full sm:w-auto">
                    Go Home
                </Button>
            </div>
        </div>
    );
}

export default UnAuthorized;