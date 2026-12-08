import { Outlet } from "react-router-dom";
import AdminSidebar from "./sidebar";
import AdminHeader from "./header";
import { useState } from "react";

function AdminLayout() {
    const [openSidebar, setOpenSidebar] = useState(false);

    return (
        <div className="flex min-h-screen w-full overflow-x-clip">
            {/* admin sidebar */}
            <AdminSidebar open={openSidebar} setOpen={setOpenSidebar} />
            <div className="flex flex-1 flex-col min-w-0">
                {/* admin header */}
                <AdminHeader setOpen={setOpenSidebar} />
                <main className="flex-1 bg-muted/40 p-3 sm:p-4 md:p-6 min-w-0">
                    <div className="mx-auto w-full max-w-[1440px]">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;