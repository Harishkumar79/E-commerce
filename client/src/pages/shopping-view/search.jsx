import ProductDetailsDialog from "@/components/shopping-view/product-details";
import ShoppingProductTile from "@/components/shopping-view/product-tile";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { fetchProductDetails } from "@/store/shop/product-slice";
import { getSearchResults, resetSearchResults } from "@/store/shop/search-slice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

function SearchProducts() {

    const [keyword , setKeyword] = useState('');
    const [searchParams , setSearchParams] = useSearchParams();
    const dispatch = useDispatch();
    const {user} = useSelector(state => state.auth);
    const {searchResults} = useSelector(state => state.shopSearch);
    const {cartItems} = useSelector(state => state.shopCart);
    const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
    const { productDetails } = useSelector(state => state.shopProducts);

    const { toast } = useToast();

    useEffect(()=>{
        if(keyword && keyword.trim() !== '' && keyword.trim().length > 2){
            setTimeout(()=>{
                setSearchParams(new URLSearchParams(`?keyword=${keyword}`));
                dispatch(getSearchResults(keyword));
            },1000)
        }
        else{
            setSearchParams(new URLSearchParams(`?keyword=${keyword}`));
            dispatch(resetSearchResults());
        }
    },[keyword])

    function handleAddToCart(getCurrentProductId , getTotalStock) {
        // console.log('cartItems', cartItems);
        let getCartItems = cartItems.items || [];

        if (getCartItems.length) {
            const indexOfCurrentItem = getCartItems.findIndex(item => item.productId === getCurrentProductId);
            if (indexOfCurrentItem > -1) {
                const getQuantity = getCartItems[indexOfCurrentItem].quantity;

                if(getQuantity + 1 > getTotalStock){
                    toast({
                        title : `Only ${getQuantity} quantity can be added for this items`,
                        variant : 'destructive'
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

    function handleGetProductDetails(getCurrentProductId) {
        dispatch(fetchProductDetails(getCurrentProductId));
    }

    useEffect(() => {
        if (productDetails !== null) {
            setOpenDetailsDialog(true);
        }
    }, [productDetails])

    // console.log('searchResults', searchResults);

    return (
        <div className="mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
            <div className="flex justify-center mb-6 sm:mb-8">
                <div className="w-full max-w-2xl flex items-center">
                    <Input
                        className="h-11 sm:h-12 px-4 text-sm sm:text-base"
                        value={keyword}
                        name="keyword"
                        onChange={(event) => setKeyword(event.target.value)}
                        placeholder="Search products..."
                    />
                </div>
            </div>
            {!searchResults.length ? (
                <div className="py-10 sm:py-16 text-center">
                    <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
                        {keyword.trim().length > 2 ? "No results found!" : "Search for products"}
                    </h1>
                    <p className="mt-2 text-xs sm:text-sm text-muted-foreground">
                        {keyword.trim().length > 2
                            ? "Try adjusting your search keyword."
                            : "Type at least 3 characters to start searching."}
                    </p>
                </div>
            ) : null}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                {searchResults.map((item) => (
                    <ShoppingProductTile
                        handleAddToCart={handleAddToCart}
                        product={item}
                        key={item._id}
                        handleGetProductDetails={handleGetProductDetails}
                    />
                ))}
            </div>
            <ProductDetailsDialog
                open={openDetailsDialog}
                setOpen={setOpenDetailsDialog}
                productDetails={productDetails}
            />
        </div>
    );
}

export default SearchProducts;