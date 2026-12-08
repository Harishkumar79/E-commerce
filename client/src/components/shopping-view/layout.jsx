import { Outlet } from "react-router-dom";
import ShoppingHeader from "./header";

function ShoppingLayout() {
    return (
        <div className="flex min-h-screen w-full flex-col bg-white overflow-x-clip">
            {/* common header components of shopping view */}
            <ShoppingHeader />
            <main className="flex flex-1 flex-col w-full min-w-0">
                <Outlet />
            </main>
        </div>
    );
}

export default ShoppingLayout;