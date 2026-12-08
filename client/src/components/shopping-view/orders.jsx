import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Dialog } from "../ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import ShoppingOrderDetailsView from "./order-details";
import { useDispatch, useSelector } from "react-redux";
import { getAllOrderByUser, getOrderDetails, resetOrderDetails } from "@/store/shop/order-slice";
import { Badge } from "../ui/badge";

function ShoppingOrders() {

    const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
    const dispatch = useDispatch();
    const { user } = useSelector(state=>state.auth);
    const { orderList , orderDetails } = useSelector(state=>state.shopOrder);

    function handleFetchOrderDetails(getId){
        dispatch(getOrderDetails(getId))
    }

    useEffect(()=>{
        dispatch(getAllOrderByUser(user?.id));
    },[dispatch]);

    
    useEffect(()=>{
        if(orderDetails !== null) setOpenDetailsDialog(true);
    },[orderDetails]);

    // console.log('orderDetails', orderDetails);

    function getStatusBadgeClass(status) {
        if (status === "conform" || status === "confirmed" || status === "delivered") {
            return "bg-green-500 hover:bg-green-600";
        }
        if (status === "rejected") {
            return "bg-red-600 hover:bg-red-700";
        }
        return "bg-black hover:bg-black/90";
    }

    return (
        <Card className="overflow-hidden">
            <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-lg sm:text-xl font-bold">Order History</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
                {orderList && orderList.length > 0 ? (
                    <>
                        {/* Mobile card layout */}
                        <div className="grid gap-3 md:hidden">
                            {orderList.map((orderItem) => (
                                <div
                                    key={orderItem?._id}
                                    className="rounded-lg border p-3.5 space-y-2.5 text-sm bg-card"
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className="text-xs text-muted-foreground">Order ID</p>
                                            <p className="font-mono text-xs sm:text-sm font-medium break-all">
                                                {orderItem?._id}
                                            </p>
                                        </div>
                                        <Badge className={`shrink-0 py-0.5 px-2.5 text-xs ${getStatusBadgeClass(orderItem?.orderStatus)}`}>
                                            {orderItem?.orderStatus}
                                        </Badge>
                                    </div>
                                    <div className="flex items-center justify-between text-xs sm:text-sm text-muted-foreground">
                                        <span>Date: {orderItem?.orderDate?.split("T")[0]}</span>
                                        <span className="font-semibold text-foreground">${orderItem?.totalAmount}</span>
                                    </div>
                                    <Button
                                        onClick={() => handleFetchOrderDetails(orderItem?._id)}
                                        className="w-full h-9 text-xs sm:text-sm"
                                    >
                                        View Details
                                    </Button>
                                </div>
                            ))}
                        </div>

                        {/* Desktop table layout */}
                        <div className="hidden md:block">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Order ID</TableHead>
                                        <TableHead className="whitespace-nowrap">Order Date</TableHead>
                                        <TableHead className="whitespace-nowrap">Order Status</TableHead>
                                        <TableHead className="whitespace-nowrap">Order Price</TableHead>
                                        <TableHead className="text-right">
                                            <span className="sr-only">Details</span>
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {orderList.map((orderItem) => (
                                        <TableRow key={orderItem?._id}>
                                            <TableCell className="font-mono text-xs lg:text-sm break-all">
                                                {orderItem?._id}
                                            </TableCell>
                                            <TableCell className="whitespace-nowrap">
                                                {orderItem?.orderDate?.split("T")[0]}
                                            </TableCell>
                                            <TableCell className="whitespace-nowrap">
                                                <Badge className={`py-1 px-3 ${getStatusBadgeClass(orderItem?.orderStatus)}`}>
                                                    {orderItem?.orderStatus}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="whitespace-nowrap font-medium">
                                                ${orderItem?.totalAmount}
                                            </TableCell>
                                            <TableCell className="text-right whitespace-nowrap">
                                                <Button
                                                    size="sm"
                                                    onClick={() => handleFetchOrderDetails(orderItem?._id)}
                                                >
                                                    View Details
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </>
                ) : (
                    <p className="text-sm sm:text-base text-muted-foreground text-center py-6">
                        No orders found.
                    </p>
                )}

                <Dialog
                    open={openDetailsDialog}
                    onOpenChange={() => {
                        setOpenDetailsDialog(false);
                        dispatch(resetOrderDetails());
                    }}
                >
                    <ShoppingOrderDetailsView orderDetails={orderDetails} />
                </Dialog>
            </CardContent>
        </Card>
    );
}

export default ShoppingOrders;