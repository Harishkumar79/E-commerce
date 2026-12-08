import { HousePlug, LogOut, Menu, ShoppingCart, User } from "lucide-react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "../ui/sheet";
import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import { ShoppingViewHeaderMenuItem } from "@/config";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { resetTokenAndCredentials } from "@/store/auth-slices";
import UserCartWrapper from "./cart-wrapper";
import { useEffect, useState } from "react";
import { fetchCartItems } from "@/store/shop/cart-slice";
import { Label } from "../ui/label";

function MenuItems({ onItemClick }) {
    const navigate = useNavigate();
    const location = useLocation();
    const [, setSearchParams] = useSearchParams();

    function handleNavigate(getCurrentMenuItem) {
        sessionStorage.removeItem("filters");
        const currentFilter =
            getCurrentMenuItem.id !== "home" &&
            getCurrentMenuItem.id !== "products" &&
            getCurrentMenuItem.id !== "search"
                ? {
                      category: [getCurrentMenuItem.id],
                  }
                : null;

        sessionStorage.setItem("filters", JSON.stringify(currentFilter));

        if (location.pathname.includes("listing") && currentFilter !== null) {
            setSearchParams(new URLSearchParams(`?category=${getCurrentMenuItem.id}`));
        } else {
            navigate(getCurrentMenuItem.path);
        }

        if (onItemClick) {
            onItemClick();
        }
    }

    return (
        <nav className="flex flex-col lg:flex-row lg:items-center gap-1 lg:gap-5 xl:gap-6">
            {ShoppingViewHeaderMenuItem.map((menuItem) => (
                <Label
                    className="text-base lg:text-sm xl:text-base font-medium cursor-pointer rounded-md px-2 py-2.5 lg:px-0 lg:py-1 hover:bg-muted lg:hover:bg-transparent lg:hover:text-primary transition-colors whitespace-nowrap"
                    key={menuItem.id}
                    onClick={() => handleNavigate(menuItem)}
                >
                    {menuItem.label}
                </Label>
            ))}
        </nav>
    );
}

function HeaderRightContent() {
    const { user } = useSelector((state) => state.auth);
    const { cartItems } = useSelector((state) => state.shopCart);
    const [openCartSheet, setOpenCartSheet] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    function handleLogout() {
        dispatch(resetTokenAndCredentials());
        sessionStorage.clear();
        navigate("/auth/login");
    }

    useEffect(() => {
        if (user?.id) {
            dispatch(fetchCartItems(user?.id));
        }
    }, [dispatch, user?.id]);

    const cartCount = cartItems?.items?.length || 0;

    return (
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Sheet open={openCartSheet} onOpenChange={setOpenCartSheet}>
                <Button
                    onClick={() => setOpenCartSheet(true)}
                    variant="outline"
                    size="icon"
                    className="relative h-9 w-9 sm:h-10 sm:w-10 shrink-0"
                >
                    <ShoppingCart className="w-5 h-5" />
                    <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground">
                        {cartCount}
                    </span>
                    <span className="sr-only">User cart</span>
                </Button>
                <UserCartWrapper setOpenCartSheet={setOpenCartSheet} cartItems={cartItems?.items || []} />
            </Sheet>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-9 w-9 sm:h-10 sm:w-10 rounded-full p-0 shrink-0">
                        <Avatar className="h-9 w-9 sm:h-10 sm:w-10 bg-black cursor-pointer">
                            <AvatarFallback className="bg-black text-white text-sm font-extrabold">
                                {user?.userName?.[0]?.toUpperCase() || "U"}
                            </AvatarFallback>
                        </Avatar>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel className="truncate">
                        Logged in as {user?.userName || "User"}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="cursor-pointer py-2" onClick={() => navigate("/shop/account")}>
                        <User className="mr-2 h-4 w-4" />
                        Account
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="cursor-pointer py-2" onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}

function ShoppingHeader() {
    const [openMenuSheet, setOpenMenuSheet] = useState(false);

    return (
        <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
            <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <Sheet open={openMenuSheet} onOpenChange={setOpenMenuSheet}>
                        <SheetTrigger asChild>
                            <Button variant="outline" size="icon" className="h-9 w-9 lg:hidden shrink-0">
                                <Menu className="h-5 w-5" />
                                <span className="sr-only">Toggle header menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-[82vw] max-w-xs overflow-y-auto">
                            <SheetHeader className="border-b pb-3 mb-4 text-left">
                                <SheetTitle className="flex items-center gap-2 text-lg font-bold">
                                    <HousePlug className="h-5 w-5" />
                                    <span>Ecommerce</span>
                                </SheetTitle>
                                <SheetDescription className="sr-only">
                                    Navigation menu
                                </SheetDescription>
                            </SheetHeader>
                            <MenuItems onItemClick={() => setOpenMenuSheet(false)} />
                        </SheetContent>
                    </Sheet>
                    <Link to={"/shop/home"} className="flex items-center gap-2 min-w-0">
                        <HousePlug className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" />
                        <span className="font-bold text-base sm:text-lg truncate">Ecommerce</span>
                    </Link>
                </div>

                <div className="hidden lg:block">
                    <MenuItems />
                </div>

                <HeaderRightContent />
            </div>
        </header>
    );
}

export default ShoppingHeader;