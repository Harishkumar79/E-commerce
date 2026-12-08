import { StarIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import { Separator } from "../ui/separator";
import { Input } from "../ui/input";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { useToast } from "@/hooks/use-toast";
import { setProductDetails } from "@/store/shop/product-slice";
import { Label } from "../ui/label";
import StarRatingComponent from "../common/star-rating";
import { useEffect, useState } from "react";
import { addReview, getReviews } from "@/store/shop/review-slice";

function ProductDetailsDialog({ open, setOpen, productDetails }) {

    const [reviewMsg, setReviewMsg] = useState('');
    const [rating, setRating] = useState(0);
    const dispatch = useDispatch();
    const { user } = useSelector(state => state.auth);
    const { cartItems } = useSelector(state => state.shopCart);
    const { reviews } = useSelector(state => state.shopReview);
    const { toast } = useToast();

    function handleRatingChange(getRating) {
        setRating(getRating);
    }

    function handleAddReview() {
        dispatch(addReview({
            productId: productDetails?._id,
            userId: user?.id,
            userName: user?.userName,
            reviewMessage: reviewMsg,
            reviewValue: rating
        })).then(data => {
            if (data.payload.success) {
                setRating(0)
                setReviewMsg('')
                dispatch(getReviews(productDetails?._id))
                toast({
                    title: "Review add successfully!"
                })
            }
        })
    }

    function handleAddToCart(getCurrentProductId, getTotalStock) {
        // console.log('getCurrentProductId', getCurrentProductId);

        let getCartItems = cartItems.items || [];
        if (getCartItems.length) {
            const indexOfCurrentItem = getCartItems.findIndex(item => item.productId === getCurrentProductId);
            if (indexOfCurrentItem > -1) {
                const getQuantity = getCartItems[indexOfCurrentItem].quantity;

                if (getQuantity + 1 > getTotalStock) {
                    toast({
                        title: `Only ${getQuantity} quantity can be added for this items`,
                        variant: 'destructive'
                    })

                    return;
                }
            }
        }

        dispatch(addToCart({ userId: user?.id, productId: getCurrentProductId, quantity: 1 })).then(data => {
            if (data?.payload.success) {
                dispatch(fetchCartItems(user?.id));
                toast({
                    title: "Product is added to cart"
                })
            }
        })
    }

    function handelDialogClose() {
        setOpen(false);
        dispatch(setProductDetails());
        setRating(0);
        setReviewMsg("");
    }

    useEffect(() => {
        if (productDetails !== null) {
            dispatch(getReviews(productDetails?._id))
        }
    }, [productDetails])

    // console.log(reviews, "reviews");

    const averageReview = reviews && reviews.length > 0 ?
        reviews.reduce((sum, reviewItem) => sum + reviewItem.reviewValue, 0) / reviews.length
        : 0;


    // console.log('productDetails', productDetails);

    return (
        <Dialog open={open} onOpenChange={handelDialogClose}>
            <DialogContent
                aria-describedby={undefined}
                className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 w-[calc(100%-1.5rem)] max-w-4xl max-h-[90dvh] overflow-y-auto p-4 sm:p-6 md:p-8"
            >
                <DialogTitle className="sr-only">{productDetails?.title || "Product details"}</DialogTitle>
                <div className="relative overflow-hidden rounded-lg border bg-muted/20 p-2 sm:p-3 flex items-center justify-center self-start">
                    <img
                        src={productDetails?.image}
                        alt={productDetails?.title}
                        width={600}
                        height={600}
                        className="aspect-square max-h-[260px] sm:max-h-[340px] md:max-h-[460px] w-full object-cover rounded-md"
                    />
                </div>
                <div className="flex flex-col min-w-0">
                    <div>
                        <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold break-words pr-6">
                            {productDetails?.title}
                        </h1>
                        <p className="text-muted-foreground text-sm sm:text-base mt-2 sm:mt-3 mb-4 leading-relaxed break-words">
                            {productDetails?.description}
                        </p>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                        <p
                            className={`text-xl sm:text-2xl lg:text-3xl font-bold ${
                                productDetails?.salePrice > 0 ? "line-through text-muted-foreground" : "text-primary"
                            }`}
                        >
                            ${productDetails?.price}
                        </p>
                        {productDetails?.salePrice > 0 ? (
                            <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-primary">
                                ${productDetails?.salePrice}
                            </p>
                        ) : null}
                    </div>
                    <div className="flex items-center gap-2 mt-2.5 flex-wrap">
                        <StarRatingComponent rating={averageReview} size="sm" />
                        <span className="text-xs sm:text-sm text-muted-foreground">({averageReview.toFixed(2)})</span>
                    </div>
                    <div className="my-4 sm:my-5">
                        {productDetails?.totalStock === 0 ? (
                            <Button disabled className="w-full h-10 sm:h-11 opacity-60 cursor-not-allowed text-sm sm:text-base">
                                Out Of Stock
                            </Button>
                        ) : (
                            <Button
                                className="w-full h-10 sm:h-11 text-sm sm:text-base"
                                onClick={() => handleAddToCart(productDetails?._id, productDetails?.totalStock)}
                            >
                                Add to Cart
                            </Button>
                        )}
                    </div>
                    <Separator />
                    <div className="mt-4 flex flex-col gap-4">
                        <div className="max-h-[220px] sm:max-h-[260px] overflow-y-auto pr-1">
                            <h2 className="text-base sm:text-lg font-bold mb-3">Reviews</h2>
                            <div className="grid gap-4">
                                {reviews && reviews.length > 0 ? (
                                    reviews.map((reviewItem, index) => (
                                        <div className="flex gap-3 items-start" key={reviewItem?._id || index}>
                                            <Avatar className="w-9 h-9 border shrink-0">
                                                <AvatarFallback className="text-xs font-bold">
                                                    {reviewItem?.userName?.[0]?.toUpperCase() || "U"}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="grid gap-1 min-w-0 flex-1">
                                                <h3 className="font-semibold text-sm truncate">{reviewItem?.userName}</h3>
                                                <StarRatingComponent rating={reviewItem?.reviewValue} size="sm" />
                                                <p className="text-xs sm:text-sm text-muted-foreground break-words">
                                                    {reviewItem?.reviewMessage}
                                                </p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-muted-foreground">No reviews yet.</p>
                                )}
                            </div>
                        </div>
                        <div className="flex flex-col gap-2.5 pt-2 border-t">
                            <Label className="text-sm font-semibold">Write a review</Label>
                            <StarRatingComponent rating={rating} handleRatingChange={handleRatingChange} />
                            <Input
                                name="reviewMsg"
                                value={reviewMsg}
                                onChange={(event) => setReviewMsg(event.target.value)}
                                placeholder="Write a review..."
                                className="text-sm"
                            />
                            <Button
                                disabled={reviewMsg.trim() === ""}
                                onClick={handleAddReview}
                                className="w-full h-10 text-sm"
                            >
                                Submit
                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}

export default ProductDetailsDialog;