import { HousePlug } from "lucide-react";
import { Outlet } from "react-router-dom";

function AuthLayout() {
    return (
        <div className="flex min-h-[100dvh] w-full flex-col lg:flex-row">
            <div className="flex lg:hidden items-center justify-center gap-2 bg-black px-4 py-5 text-white">
                <HousePlug className="h-6 w-6 shrink-0" />
                <span className="text-xl font-extrabold tracking-tight">Ecommerce</span>
            </div>
            <div className="hidden lg:flex items-center justify-center bg-black lg:w-1/2 px-10 xl:px-14">
                <div className="max-w-md space-y-4 text-center text-primary-foreground">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
                        <HousePlug className="h-7 w-7 text-white" />
                    </div>
                    <h1 className="text-3xl xl:text-4xl font-extrabold tracking-tight text-white">
                        Welcome to Ecommerce
                    </h1>
                    <p className="text-sm xl:text-base text-slate-300">
                        Discover quality products, seamless checkout, and fast order tracking on any device.
                    </p>
                </div>
            </div>
            <div className="flex flex-1 items-center justify-center bg-background px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
                <Outlet />
            </div>
        </div>
    );
}

export default AuthLayout;