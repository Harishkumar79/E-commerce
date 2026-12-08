import Address from "@/components/shopping-view/address";
import bannerImg from "../../assets/account.jpg"
import { useDispatch, useSelector } from "react-redux";
import UserCartItemsContent from "@/components/shopping-view/cart-items-content";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { createNewOrder } from "@/store/shop/order-slice";
import { useToast } from "@/hooks/use-toast";

function ShoppingCheckout() {

    const { cartItems } = useSelector((state) => state.shopCart);
    const { user } = useSelector((state) => state.auth);
    const [currentSelectedAddress, setCurrentSelectedAddress] = useState(null);
    const [isPaymentStart, setIsPaymentStart] = useState(false);
    const {approvalURL} = useSelector(state=>state.shopOrder);
    const {toast} = useToast();
    const dispatch = useDispatch();

    // console.log('cartItems', cartItems.items);
    // console.log('cartItems', currentSelectedAddress);

    // Calculate the total cart amount
    const totalCartAmount = cartItems && cartItems.items && cartItems.items.length > 0
        ? cartItems.items.reduce((sum, currentItem) => (
            sum + (
                currentItem.salePrice > 0 ? currentItem.salePrice : currentItem.price
            ) * currentItem.quantity
        ), 0)
        : 0;
        

    function handleInitiatePaypalPayment() {

        if(!cartItems?.items || cartItems.items.length === 0){
            toast({
                title : "Your cart is empty. Please add items to proceed",
                variant : "destructive"
            })

            return
        }

        if(currentSelectedAddress === null){
            toast({
                title : "Please select one address to proceed.",
                variant : "destructive"
            })

            return
        }

        const orderData = {
            userId: user?.id,
            cartId: cartItems?._id,
            cartItems: cartItems.items.map(singleCartItem => ({
                productId: singleCartItem?.productId,
                title: singleCartItem?.title,
                image: singleCartItem?.image,
                price: singleCartItem?.price,
                salePrice: singleCartItem?.salePrice > 0 ? singleCartItem?.salePrice : singleCartItem?.price,
                quantity: singleCartItem?.quantity
            })),
            addressInfo: {
                addressId: currentSelectedAddress?._id,
                address:  currentSelectedAddress?.address,
                city:  currentSelectedAddress?.city,
                pincode:  currentSelectedAddress?.pincode,
                phone:  currentSelectedAddress?.phone,
                notes:  currentSelectedAddress?.notes
            },
            orderStatus: 'pending',
            paymentMethod: 'paypal',
            paymentStatus: 'pending',
            totalAmount: totalCartAmount,
            orderDate: new Date(),
            orderUpdateDate: new Date(),
            paymentId: '',
            payerId: '',
        }

        // console.log('orderData', orderData);

        dispatch(createNewOrder(orderData)).then((data)=>{
            // console.log('data-order', data);

            if(data?.payload?.success){
                 setIsPaymentStart(true);
            }else{
                setIsPaymentStart(false);
            }
        })
    }


    if(approvalURL){
        window.location.href = approvalURL;
    }


    return (
        <div className="flex flex-col w-full">
            <div className="relative h-[160px] sm:h-[220px] md:h-[260px] lg:h-[300px] w-full overflow-hidden">
                <img
                    src={bannerImg}
                    alt="Checkout banner"
                    className="h-full w-full object-cover object-center"
                />
            </div>
            <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-8 px-3 sm:px-6 lg:px-8 py-5 sm:py-8">
                <div className="min-w-0">
                    <Address
                        selectedId={currentSelectedAddress}
                        setCurrentSelectedAddress={setCurrentSelectedAddress}
                    />
                </div>
                <div className="flex flex-col gap-4 min-w-0 rounded-lg border bg-card p-4 sm:p-6 shadow-sm self-start">
                    <h2 className="text-lg sm:text-xl font-bold">Order Summary</h2>
                    <div className="flex flex-col gap-3">
                        {cartItems && cartItems.items && cartItems.items.length > 0 ? (
                            cartItems.items.map((item) => (
                                <UserCartItemsContent key={item.productId} cartItem={item} />
                            ))
                        ) : (
                            <p className="text-sm text-muted-foreground py-4 text-center">
                                Your cart is empty.
                            </p>
                        )}
                    </div>

                    <div className="border-t pt-4 mt-2 space-y-4">
                        <div className="flex justify-between items-center text-base sm:text-lg">
                            <span className="font-bold">Total</span>
                            <span className="font-bold">${totalCartAmount.toFixed(2)}</span>
                        </div>
                        <Button
                            onClick={handleInitiatePaypalPayment}
                            className="w-full h-10 sm:h-11 text-sm sm:text-base"
                        >
                            {isPaymentStart ? "Processing PayPal Payment..." : "Checkout with PayPal"}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ShoppingCheckout;