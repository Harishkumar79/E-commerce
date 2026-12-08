import { Fragment } from "react";
import { LayoutDashboard, ShoppingBasket, ScrollText, ChartNoAxesCombined } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "../ui/sheet";

const adminSidebarMenuItems = [
    {
        id: "dashboard",
        label: "Dashboard",
        path: "/admin/dashboard",
        icon: <LayoutDashboard className="h-5 w-5 shrink-0" />,
    },
    {
        id: "products",
        label: "Products",
        path: "/admin/products",
        icon: <ShoppingBasket className="h-5 w-5 shrink-0" />,
    },
    {
        id: "orders",
        label: "Orders",
        path: "/admin/orders",
        icon: <ScrollText className="h-5 w-5 shrink-0" />,
    },
];

function MenuItems({ setOpen }) {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <nav className="mt-6 flex flex-col gap-1.5">
            {adminSidebarMenuItems.map((menuItem) => {
                const isActive = location.pathname === menuItem.path;
                return (
                    <button
                        type="button"
                        key={menuItem.id}
                        onClick={() => {
                            navigate(menuItem.path);
                            if (setOpen) setOpen(false);
                        }}
                        className={`flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm sm:text-base font-medium transition-colors text-left ${
                            isActive
                                ? "bg-muted text-foreground font-semibold"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                    >
                        {menuItem.icon}
                        <span>{menuItem.label}</span>
                    </button>
                );
            })}
        </nav>
    );
}

function AdminSidebar({ open, setOpen }) {
    const navigate = useNavigate();

    return (
        <Fragment>
            <Sheet open={open} onOpenChange={setOpen}>
                <SheetContent side="left" className="w-[80vw] max-w-[260px] p-4 sm:p-6">
                    <div className="flex flex-col h-full">
                        <SheetHeader className="border-b pb-3 text-left">
                            <SheetTitle className="flex items-center gap-2 text-lg sm:text-xl font-extrabold">
                                <ChartNoAxesCombined className="h-6 w-6 shrink-0" />
                                <span>Admin Panel</span>
                            </SheetTitle>
                            <SheetDescription className="sr-only">
                                Admin navigation links
                            </SheetDescription>
                        </SheetHeader>
                        <MenuItems setOpen={setOpen} />
                    </div>
                </SheetContent>
            </Sheet>
            <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r bg-background p-5 sticky top-0 h-screen">
                <div
                    onClick={() => {
                        navigate("/admin/dashboard");
                    }}
                    className="flex cursor-pointer items-center gap-2.5 pb-4 border-b"
                >
                    <ChartNoAxesCombined className="h-7 w-7 shrink-0" />
                    <h1 className="text-xl font-extrabold">Admin Panel</h1>
                </div>
                <MenuItems />
            </aside>
        </Fragment>
    );
}

export default AdminSidebar;