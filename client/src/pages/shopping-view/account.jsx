import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import accImg from "../../assets/account.jpg";
import Address from "@/components/shopping-view/address";
import ShoppingOrders from "@/components/shopping-view/orders";


function ShoppingAccount() {
    return (
        <div className="flex flex-col w-full">
            <div className="relative h-[160px] sm:h-[220px] md:h-[260px] lg:h-[300px] w-full overflow-hidden">
                <img
                    src={accImg}
                    alt="Account banner"
                    className="h-full w-full object-cover object-center"
                />
            </div>
            <div className="mx-auto w-full max-w-7xl grid grid-cols-1 gap-6 px-3 sm:px-6 lg:px-8 py-5 sm:py-8">
                <div className="flex flex-col min-w-0 rounded-lg border bg-background p-3 sm:p-6 shadow-sm">
                    <Tabs defaultValue="orders" className="w-full">
                        <TabsList className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex mb-4">
                            <TabsTrigger value="orders" className="text-sm">Orders</TabsTrigger>
                            <TabsTrigger value="address" className="text-sm">Address</TabsTrigger>
                        </TabsList>
                        <TabsContent value="orders">
                            <ShoppingOrders />
                        </TabsContent>
                        <TabsContent value="address">
                            <Address />
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </div>
    );
}

export default ShoppingAccount;