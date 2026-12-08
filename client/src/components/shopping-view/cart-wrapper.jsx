import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { SheetContent, SheetDescription, SheetHeader, SheetTitle } from "../ui/sheet";
import UserCartItemsContent from "./cart-items-content";

function UserCartWrapper({ cartItems, setOpenCartSheet }) {
    const navigate = useNavigate();

    const totalCartAmount =
        cartItems && cartItems.length > 0
            ? cartItems.reduce(
                  (sum, currentItem) =>
                      sum +
                      (currentItem?.salePrice > 0 ? currentItem?.salePrice : currentItem?.price) *
                          currentItem?.quantity,
                  0
              )
            : 0;

    return (
        <SheetContent className="flex flex-col h-full w-[90vw] sm:max-w-md p-4 sm:p-6">
            <SheetHeader className="border-b pb-3 text-left">
                <SheetTitle className="text-lg sm:text-xl font-bold">Your Cart</SheetTitle>
                <SheetDescription className="sr-only">Items currently in your shopping cart</SheetDescription>
            </SheetHeader>
            <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
                {cartItems && cartItems.length > 0 ? (
                    cartItems.map((item) => <UserCartItemsContent key={item.productId} cartItem={item} />)
                ) : (
                    <p className="text-sm sm:text-base text-muted-foreground text-center py-8">
                        Your cart is empty
                    </p>
                )}
            </div>
            <div className="border-t pt-4 space-y-4">
                <div className="flex items-center justify-between text-base sm:text-lg">
                    <span className="font-bold">Total</span>
                    <span className="font-bold">${totalCartAmount.toFixed(2)}</span>
                </div>
                <Button
                    disabled={!cartItems || cartItems.length === 0}
                    onClick={() => {
                        navigate("/shop/checkout");
                        setOpenCartSheet(false);
                    }}
                    className="w-full h-10 sm:h-11 text-sm sm:text-base"
                >
                    Checkout
                </Button>
            </div>
        </SheetContent>
    );
}

export default UserCartWrapper;