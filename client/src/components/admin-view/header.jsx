import { useDispatch } from "react-redux";
import { Button } from "../ui/button";
import { AlignJustify, ChartNoAxesCombined, LogOut } from "lucide-react";
import { resetTokenAndCredentials } from "@/store/auth-slices";
import { useNavigate } from "react-router-dom";

function AdminHeader({ setOpen }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    function handleLogout() {
        dispatch(resetTokenAndCredentials());
        sessionStorage.clear();
        navigate("/auth/login");
    }

    return (
        <header className="sticky top-0 z-30 flex h-14 sm:h-16 items-center justify-between gap-2 px-3 sm:px-6 bg-background/95 backdrop-blur border-b">
            <div className="flex items-center gap-2.5 min-w-0">
                <Button
                    onClick={() => setOpen(true)}
                    variant="outline"
                    size="icon"
                    className="lg:hidden h-9 w-9 shrink-0"
                >
                    <AlignJustify className="h-5 w-5" />
                    <span className="sr-only">Toggle Menu</span>
                </Button>
                <div
                    onClick={() => navigate("/admin/dashboard")}
                    className="flex lg:hidden items-center gap-2 cursor-pointer min-w-0"
                >
                    <ChartNoAxesCombined className="h-5 w-5 shrink-0" />
                    <span className="text-base font-extrabold truncate">Admin Panel</span>
                </div>
            </div>
            <div className="flex items-center justify-end shrink-0">
                <Button
                    onClick={handleLogout}
                    className="inline-flex gap-2 items-center rounded-md h-9 sm:h-10 px-3 sm:px-4 text-xs sm:text-sm font-medium shadow-sm"
                >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                </Button>
            </div>
        </header>
    );
}

export default AdminHeader;