import { Badge } from "../ui/badge";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Button } from "../ui/button";
import { brandOptionsMap, categoryOptionsMap } from "@/config";

function handleGetProductDetails(getCurrentProductId) {
    // console.log('getCurrentProductId', getCurrentProductId);
}

function ShoppingProductTile({ product, handleGetProductDetails, handleAddToCart }) {
    return (
        <Card className="w-full h-full flex flex-col overflow-hidden transition-shadow hover:shadow-md">
            <div
                className="flex-1 flex flex-col cursor-pointer"
                onClick={() => {
                    handleGetProductDetails(product?._id);
                }}
            >
                <div className="relative w-full aspect-[4/3] sm:h-56 md:h-64 overflow-hidden bg-muted/20">
                    <img
                        src={product?.image}
                        alt={product?.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    {product?.totalStock === 0 ? (
                        <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600 text-[11px] sm:text-xs px-2 py-0.5">
                            Out Of Stock
                        </Badge>
                    ) : product?.totalStock < 10 ? (
                        <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600 text-[11px] sm:text-xs px-2 py-0.5">
                            {`Only ${product?.totalStock} left`}
                        </Badge>
                    ) : product?.salePrice > 0 ? (
                        <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600 text-[11px] sm:text-xs px-2 py-0.5">
                            Sale
                        </Badge>
                    ) : null}
                </div>
                <CardContent className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2">
                    <h2 className="text-base sm:text-lg font-bold line-clamp-2 break-words leading-snug">
                        {product?.title}
                    </h2>
                    <div className="space-y-1.5">
                        <div className="flex justify-between items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                            <span className="truncate">{categoryOptionsMap[product?.category]}</span>
                            <span className="truncate">{brandOptionsMap[product?.brand]}</span>
                        </div>
                        <div className="flex justify-between items-center gap-2">
                            <span
                                className={`${
                                    product?.salePrice > 0 ? "line-through text-muted-foreground" : "text-primary"
                                } text-base sm:text-lg font-semibold`}
                            >
                                ${product?.price}
                            </span>
                            {product?.salePrice > 0 ? (
                                <span className="text-base sm:text-lg font-bold text-primary">
                                    ${product?.salePrice}
                                </span>
                            ) : null}
                        </div>
                    </div>
                </CardContent>
            </div>
            <CardFooter className="p-3.5 sm:p-4 pt-0 mt-auto">
                {product?.totalStock === 0 ? (
                    <Button disabled className="w-full h-9 sm:h-10 text-xs sm:text-sm opacity-60 cursor-not-allowed">
                        Out Of Stock
                    </Button>
                ) : (
                    <Button
                        onClick={() => {
                            handleAddToCart(product?._id, product?.totalStock);
                        }}
                        className="w-full h-9 sm:h-10 text-xs sm:text-sm"
                    >
                        Add to Cart
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
}

export default ShoppingProductTile;