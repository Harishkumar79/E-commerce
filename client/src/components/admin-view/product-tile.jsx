import { Button } from "../ui/button";

import { Card , CardContent , CardFooter } from "../ui/card";


function AdminProductTile({ product, setFormData, setCurrentEditedId, setOpenCreateproductsDialog, handleDelete }) {
    return (
        <Card className="w-full h-full flex flex-col overflow-hidden transition-shadow hover:shadow-md">
            <div className="relative w-full aspect-[4/3] sm:h-52 md:h-56 overflow-hidden bg-muted/20">
                <img
                    src={product?.image}
                    alt={product?.title}
                    className="w-full h-full object-cover"
                />
            </div>
            <CardContent className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2">
                <h2 className="text-base sm:text-lg font-bold line-clamp-2 break-words leading-snug">
                    {product?.title}
                </h2>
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
            </CardContent>
            <CardFooter className="flex items-center gap-2 p-3.5 sm:p-4 pt-0 mt-auto">
                <Button
                    variant="outline"
                    className="flex-1 h-9 sm:h-10 text-xs sm:text-sm"
                    onClick={() => {
                        setOpenCreateproductsDialog(true);
                        setCurrentEditedId(product?._id);
                        setFormData(product);
                    }}
                >
                    Edit
                </Button>
                <Button
                    className="flex-1 h-9 sm:h-10 text-xs sm:text-sm"
                    onClick={() => {
                        handleDelete(product._id);
                    }}
                >
                    Delete
                </Button>
            </CardFooter>
        </Card>
    );
}

export default AdminProductTile;