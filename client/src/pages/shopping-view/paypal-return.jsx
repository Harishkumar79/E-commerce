import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { capturePayment } from "@/store/shop/order-slice";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";


function PaypalReturnPage() {

    const dispatch = useDispatch();
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const paymentId = params.get('paymentId');
    const payerId = params.get('PayerID');

    useEffect(()=>{
        if(paymentId && payerId){
            const orderId = JSON.parse(sessionStorage.getItem('currentOrderId'));

            dispatch(capturePayment({paymentId , payerId , orderId})).then(data=>{
                if(data?.payload?.success){
                    sessionStorage.removeItem("currentOrderId");
                    window.location.href = "/shop/payment-success";
                }
            })
        }
    },[[paymentId,payerId , dispatch]])

    return (
        <div className="mx-auto flex w-full max-w-lg items-center justify-center px-4 py-12 sm:py-16">
            <Card className="w-full p-6 sm:p-8 text-center">
                <CardHeader className="p-0">
                    <CardTitle className="text-lg sm:text-2xl font-bold">
                        Processing Payment... please wait!
                    </CardTitle>
                </CardHeader>
            </Card>
        </div>
    );
}

export default PaypalReturnPage;