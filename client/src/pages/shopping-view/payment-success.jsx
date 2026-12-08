import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

function PaymentSuccessPage() {

     const navigate = useNavigate();

    return (
        <div className="mx-auto flex w-full max-w-lg items-center justify-center px-4 py-12 sm:py-16">
            <Card className="w-full p-6 sm:p-10 text-center space-y-5">
                <CardHeader className="p-0">
                    <CardTitle className="text-2xl sm:text-3xl font-bold">
                        Payment is successful!
                    </CardTitle>
                </CardHeader>
                <Button className="w-full sm:w-auto h-10 px-6" onClick={() => navigate("/shop/account")}>
                    View Orders
                </Button>
            </Card>
        </div>
    );
}

export default PaymentSuccessPage;