import ProductFilter from "@/components/shopping-view/filter";
import ProductDetailsDialog from "@/components/shopping-view/product-details";
import ShoppingProductTile from "@/components/shopping-view/product-tile";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { sortOptions } from "@/config";
import { useToast } from "@/hooks/use-toast";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { fetchAllFilteredProduct, fetchProductDetails } from "@/store/shop/product-slice";
import { ArrowUpDownIcon, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createSearchParams, useSearchParams } from "react-router-dom";


function createSearchParamsHelper(filterParams) {
    const queryParams = [];

    for (const [key, value] of Object.entries(filterParams)) {
        if (Array.isArray(value) && value.length > 0) {
            const paramValue = value.join(',');

            queryParams.push(`${key}=${encodeURIComponent(paramValue)}`);
        }
    }

    return queryParams.join("&");
}

function ShoppingListing() {
    const { productList, productDetails } = useSelector(state => state.shopProducts);
    const dispatch = useDispatch();
    const { user } = useSelector(state => state.auth);
    const { cartItems } = useSelector(state => state.shopCart);
    const [filters, setFilters] = useState({});
    const [sort, setSort] = useState(null);
    const [searchParams, setSearchParams] = useSearchParams();
    const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
    const [openFilterSheet, setOpenFilterSheet] = useState(false);
    const { toast } = useToast();

    const categorySearchParam = searchParams.get('category');


    function handleSort(value) {
        setSort(value);
    }

    function handleFilter(getSectionId, getCurrentOption) {
        // console.log('getSectionId :' , getSectionId , '|| getCurrentOption', getCurrentOption);

        let cpyFilters = { ...filters };
        const indexOfCurrentSection = Object.keys(cpyFilters).indexOf(getSectionId);

        if (indexOfCurrentSection === -1) {
            cpyFilters = {
                ...cpyFilters,
                [getSectionId]: [getCurrentOption]
            }
        } else {
            const indexOfCurrentOption = cpyFilters[getSectionId].indexOf(getCurrentOption);

            if (indexOfCurrentOption === -1) cpyFilters[getSectionId].push(getCurrentOption);
            else cpyFilters[getSectionId].splice(indexOfCurrentOption, 1);
        }

        setFilters(cpyFilters);
        sessionStorage.setItem('filters', JSON.stringify(cpyFilters));
    }

    function handleGetProductDetails(getCurrentProductId) {
        dispatch(fetchProductDetails(getCurrentProductId));
    }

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

    useEffect(() => {
        setSort("price-lowtohigh");
        setFilters(JSON.parse(sessionStorage.getItem('filters')) || {});
    }, [categorySearchParam]);

    useEffect(() => {
        if (filters && Object.keys(filters).length > 0) {
            const createQueryString = createSearchParamsHelper(filters)
            setSearchParams(new URLSearchParams(createQueryString))
        }
    }, [filters]);

    // console.log('searchParams', searchParams);

    //fetch list of products
    useEffect(() => {
        if (filters !== null && sort !== null)
            dispatch(fetchAllFilteredProduct({ filterParams: filters, sortParams: sort }));
    }, [dispatch, sort, filters]);

    useEffect(() => {
        if (productDetails !== null) {
            setOpenDetailsDialog(true);
        }
    }, [productDetails])

    // console.log('productList', productList);

    const activeFilterCount = Object.values(filters || {}).reduce(
        (count, arr) => count + (Array.isArray(arr) ? arr.length : 0),
        0
    );

    return (
        <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-[230px_1fr] xl:grid-cols-[250px_1fr] gap-4 lg:gap-6 px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
            <div className="hidden lg:block self-start sticky top-20">
                <ProductFilter filters={filters} handleFilter={handleFilter} />
            </div>
            <div className="bg-background w-full min-w-0 rounded-lg border shadow-sm">
                <div className="p-3.5 sm:p-4 border-b flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2">
                        <h1 className="text-base sm:text-lg font-extrabold">All Products</h1>
                        <span className="text-xs sm:text-sm text-muted-foreground">
                            ({productList?.length || 0})
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Sheet open={openFilterSheet} onOpenChange={setOpenFilterSheet}>
                            <SheetTrigger asChild>
                                <Button variant="outline" size="sm" className="lg:hidden h-9 px-3 text-xs sm:text-sm gap-1.5">
                                    <SlidersHorizontal className="w-3.5 h-3.5" />
                                    <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="w-[84vw] max-w-xs overflow-y-auto p-4">
                                <SheetHeader className="text-left mb-3">
                                    <SheetTitle className="text-lg font-bold">Filter Products</SheetTitle>
                                    <SheetDescription className="sr-only">
                                        Filter products by category and brand
                                    </SheetDescription>
                                </SheetHeader>
                                <ProductFilter filters={filters} handleFilter={handleFilter} />
                            </SheetContent>
                        </Sheet>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm" className="h-9 px-3 text-xs sm:text-sm flex items-center gap-1.5">
                                    <ArrowUpDownIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    <span>Sort By</span>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-[200px]">
                                <DropdownMenuRadioGroup value={sort} onValueChange={handleSort}>
                                    {sortOptions.map((sortItem) => (
                                        <DropdownMenuRadioItem value={sortItem.id} key={sortItem.id}>
                                            {sortItem.label}
                                        </DropdownMenuRadioItem>
                                    ))}
                                </DropdownMenuRadioGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 p-3.5 sm:p-4">
                    {productList && productList.length > 0 ? (
                        productList.map((productItem) => (
                            <ShoppingProductTile
                                handleGetProductDetails={handleGetProductDetails}
                                key={productItem._id}
                                product={productItem}
                                handleAddToCart={handleAddToCart}
                            />
                        ))
                    ) : (
                        <p className="col-span-full py-12 text-center text-sm sm:text-base text-muted-foreground">
                            No products match your selected filters.
                        </p>
                    )}
                </div>
            </div>
            <ProductDetailsDialog open={openDetailsDialog} setOpen={setOpenDetailsDialog} productDetails={productDetails} />
        </div>
    );
}

export default ShoppingListing;