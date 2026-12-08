import { useState } from "react";
import CommonForm from "../common/form";
import { DialogContent, DialogTitle } from "../ui/dialog";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { Badge } from "../ui/badge";
import { useDispatch, useSelector } from "react-redux";
import { getAllOrdersForAdmin, getOrderDetailsForAdmin, updateOrderStatus } from "@/store/admin/orders-slice";
import { useToast } from "@/hooks/use-toast";

const initialFormData = {
    status : ""
}

function AdminOrderDetailsView({orderDetails}) {

    const { user } = useSelector(state => state.auth);
    const dispatch = useDispatch();
    const [formData , setFormData] = useState(initialFormData);
    const { toast } = useToast();

    function handleUpdateStatus(event){
        event.preventDefault();

        const {status} = formData;
        dispatch(updateOrderStatus({id : orderDetails?._id , orderStatus : status})).then(data=>{
            if(data?.payload?.success){
                dispatch(getOrderDetailsForAdmin(orderDetails?._id));
                dispatch(getAllOrdersForAdmin());
                setFormData(initialFormData);
                toast({
                    title : data?.payload?.message
                })
            }
        })
    }

    return (
        <DialogContent aria-describedby={undefined} className="w-[calc(100%-1.5rem)] sm:max-w-[600px] max-h-[90dvh] overflow-y-auto p-4 sm:p-6">
            <DialogTitle className="text-lg sm:text-xl font-bold">Order Details</DialogTitle>
            <div className="grid gap-5">
                <div className="grid gap-2.5 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-medium text-muted-foreground">Order ID</p>
                        <Label className="font-mono text-xs sm:text-sm break-all text-right">{orderDetails?._id}</Label>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-medium text-muted-foreground">Order Date</p>
                        <Label className="text-sm">{orderDetails?.orderDate?.split("T")[0]}</Label>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-medium text-muted-foreground">Order Price</p>
                        <Label className="text-sm font-semibold">${orderDetails?.totalAmount}</Label>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-medium text-muted-foreground">Payment Method</p>
                        <Label className="text-sm capitalize">{orderDetails?.paymentMethod}</Label>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-medium text-muted-foreground">Payment Status</p>
                        <Label className="text-sm capitalize">{orderDetails?.paymentStatus}</Label>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-medium text-muted-foreground">Order Status</p>
                        <Badge
                            className={`py-1 px-3 text-xs ${
                                orderDetails?.orderStatus === "conform" ||
                                orderDetails?.orderStatus === "confirmed" ||
                                orderDetails?.orderStatus === "delivered"
                                    ? "bg-green-500"
                                    : orderDetails?.orderStatus === "rejected"
                                    ? "bg-red-600"
                                    : "bg-black"
                            }`}
                        >
                            {orderDetails?.orderStatus}
                        </Badge>
                    </div>
                </div>
                <Separator />
                <div className="grid gap-3">
                    <div className="font-semibold text-sm sm:text-base">Order Items</div>
                    <ul className="grid gap-2.5">
                        {orderDetails?.cartItems && orderDetails?.cartItems.length > 0
                            ? orderDetails?.cartItems.map((item, idx) => (
                                  <li
                                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 rounded-md border p-2.5 text-xs sm:text-sm"
                                      key={item._id || item.productId || idx}
                                  >
                                      <span className="font-medium break-words">{item.title}</span>
                                      <div className="flex items-center justify-between sm:justify-end gap-4 text-muted-foreground shrink-0">
                                          <span>Qty: {item.quantity}</span>
                                          <span className="font-semibold text-foreground">${item.price}</span>
                                      </div>
                                  </li>
                              ))
                            : null}
                    </ul>
                </div>
                <Separator />
                <div className="grid gap-2">
                    <div className="font-semibold text-sm sm:text-base">Shipping Info</div>
                    <div className="grid gap-1 text-xs sm:text-sm text-muted-foreground break-words">
                        <span className="font-medium text-foreground">{user?.userName}</span>
                        {orderDetails?.addressInfo?.address ? <span>{orderDetails.addressInfo.address}</span> : null}
                        {orderDetails?.addressInfo?.city ? <span>City: {orderDetails.addressInfo.city}</span> : null}
                        {orderDetails?.addressInfo?.pincode ? <span>Pincode: {orderDetails.addressInfo.pincode}</span> : null}
                        {orderDetails?.addressInfo?.phone ? <span>Phone: {orderDetails.addressInfo.phone}</span> : null}
                        {orderDetails?.addressInfo?.notes ? <span>Notes: {orderDetails.addressInfo.notes}</span> : null}
                    </div>
                </div>
                <Separator />
                <div>
                    <CommonForm
                        formControls={[
                            {
                                label: "Order Status",
                                name: "status",
                                componentType: "select",
                                options: [
                                    { id: "pending", label: "Pending" },
                                    { id: "inProcess", label: "In Process" },
                                    { id: "inShipping", label: "In Shipping" },
                                    { id: "delivered", label: "Delivered" },
                                    { id: "rejected", label: "Rejected" },
                                ],
                            },
                        ]}
                        formData={formData}
                        setFormData={setFormData}
                        buttonText={"Update Order Status"}
                        onSubmit={handleUpdateStatus}
                    />
                </div>
            </div>
        </DialogContent>
    );
}

export default AdminOrderDetailsView;