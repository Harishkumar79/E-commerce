import { Button } from '@/components/ui/button';
import bannerOne from '../../assets/banner-1.webp'
import bannerTwo from '../../assets/banner-2.webp'
import bannerThree from '../../assets/banner-3.webp'
import { 
    BabyIcon,ChevronLeftIcon, ChevronRightIcon, CloudLightning,
    Dice1, Dice2, Dice3, Dice4, Dice5, Dice6, FootprintsIcon,
    ShirtIcon,
    WatchIcon, 
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllFilteredProduct, fetchProductDetails } from '@/store/shop/product-slice';
import ShoppingProductTile from '@/components/shopping-view/product-tile';
import { useNavigate } from 'react-router-dom';
import { addToCart, fetchCartItems } from '@/store/shop/cart-slice';
import { useToast } from '@/hooks/use-toast';
import ProductDetailsDialog from '@/components/shopping-view/product-details';
import { getFeatureImages } from '@/store/common-slice';

const categoryWithIcon = [
    { id: "men", label: "Men", icon: ShirtIcon },
    { id: "women", label: "Women", icon: CloudLightning },
    { id: "kids", label: "Kids", icon: BabyIcon },
    { id: "accessories", label: "Accessories", icon: WatchIcon },
    { id: "footwear", label: "Footwear", icon: FootprintsIcon },
];

const brandsWithIcon = [
    { id: "nike", label: "Nike", icon: Dice1 },
    { id: "adidas", label: "Adidas" , icon: Dice2 },
    { id: "puma", label: "Puma" , icon: Dice3 },
    { id: "levi", label: "Levi's", icon: Dice4  },
    { id: "zara", label: "Zara", icon: Dice5  },
    { id: "h&m", label: "H&M", icon: Dice6  },
  ]

function ShoppingHome() {

    const [openDetailsDialog , setOpenDetailsDialog] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const navigate = useNavigate();
    const { user } = useSelector(state => state.auth)
    const { productList , productDetails} = useSelector(state => state.shopProducts);
    const {toast} = useToast();
    const dispatch = useDispatch();
    const { featureImageList } = useSelector(state => state.commonFeature)

    function handleNavigateToListingPage(getCurrentItem , section){
        // console.log('getCurrentItem', getCurrentItem , 'section' , section);
        sessionStorage.removeItem('filters');
        const currentFilter = {
            [section] : [getCurrentItem.id]
        }

        sessionStorage.setItem('filters' , JSON.stringify(currentFilter))
        navigate(`/shop/listing`);
    }

    function handleGetProductDetails(getCurrentProductId){
        dispatch(fetchProductDetails(getCurrentProductId));
    }

    function handleAddToCart(getCurrentProductId){
        // console.log('getCurrentProductId', getCurrentProductId);
        dispatch(addToCart({userId : user?.id, productId : getCurrentProductId, quantity : 1})).then(data=>{
            if(data?.payload.success){
                dispatch(fetchCartItems(user?.id));
                toast({
                    title : "Product is added to cart"
                })
            }
        })
    }

    useEffect(() => {
        if (!featureImageList || featureImageList.length === 0) return;
        const timer = setInterval(() => {
            setCurrentSlide((prevSlide) => (prevSlide + 1) % featureImageList.length);
        }, 4000);

        return () => clearInterval(timer);
    }, [featureImageList]);

    useEffect(() => {
        dispatch(fetchAllFilteredProduct({ filterParams: {}, sortParams: 'price-lotohigh' }));
    }, [dispatch]);

    useEffect(()=>{
        if(productDetails !== null){
            setOpenDetailsDialog(true);
        }
    },[productDetails]);


    useEffect(() => {
        dispatch(getFeatureImages());
    }, [dispatch])

    const hasBanners = featureImageList && featureImageList.length > 0;

    return (
        <div className="flex flex-col min-h-screen w-full">
            {hasBanners ? (
                <div className="relative w-full h-[210px] sm:h-[320px] md:h-[420px] lg:h-[520px] xl:h-[600px] overflow-hidden bg-muted">
                    {featureImageList.map((slides, index) => (
                        <img
                            src={slides?.image}
                            alt={`Featured banner ${index + 1}`}
                            key={slides?._id || index}
                            className={`${
                                index === currentSlide ? "opacity-100" : "opacity-0"
                            } absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000`}
                        />
                    ))}
                    {featureImageList.length > 1 ? (
                        <>
                            <Button
                                onClick={() =>
                                    setCurrentSlide(
                                        (prevSlide) => (prevSlide - 1 + featureImageList.length) % featureImageList.length
                                    )
                                }
                                variant="outline"
                                size="icon"
                                className="absolute top-1/2 left-2 sm:left-4 h-8 w-8 sm:h-10 sm:w-10 -translate-y-1/2 rounded-full bg-white/85 hover:bg-white shadow"
                            >
                                <ChevronLeftIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                                <span className="sr-only">Previous slide</span>
                            </Button>
                            <Button
                                onClick={() =>
                                    setCurrentSlide((prevSlide) => (prevSlide + 1) % featureImageList.length)
                                }
                                variant="outline"
                                size="icon"
                                className="absolute top-1/2 right-2 sm:right-4 h-8 w-8 sm:h-10 sm:w-10 -translate-y-1/2 rounded-full bg-white/85 hover:bg-white shadow"
                            >
                                <ChevronRightIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                                <span className="sr-only">Next slide</span>
                            </Button>
                        </>
                    ) : null}
                </div>
            ) : null}

            <section className="py-8 sm:py-10 lg:py-12 bg-gray-50">
                <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center mb-6 sm:mb-8">
                        Shop by Category
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                        {categoryWithIcon.map((categoryItem) => (
                            <Card
                                onClick={() => handleNavigateToListingPage(categoryItem, "category")}
                                key={categoryItem.id}
                                className="cursor-pointer hover:shadow-md transition-shadow"
                            >
                                <CardContent className="flex flex-col items-center justify-center p-4 sm:p-6 text-center">
                                    <categoryItem.icon className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 mb-2.5 sm:mb-4 text-primary" />
                                    <span className="font-bold text-sm sm:text-base">{categoryItem.label}</span>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-8 sm:py-10 lg:py-12 bg-white">
                <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center mb-6 sm:mb-8">
                        Shop by Brands
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
                        {brandsWithIcon.map((brandItem) => (
                            <Card
                                onClick={() => handleNavigateToListingPage(brandItem, "brand")}
                                key={brandItem.id}
                                className="cursor-pointer hover:shadow-md transition-shadow"
                            >
                                <CardContent className="flex flex-col items-center justify-center p-4 sm:p-6 text-center">
                                    <brandItem.icon className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 mb-2.5 sm:mb-4 text-primary" />
                                    <span className="font-bold text-sm sm:text-base">{brandItem.label}</span>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-8 sm:py-10 lg:py-12 bg-gray-50 flex-1">
                <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center mb-6 sm:mb-8">
                        Featured Products
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
                        {productList && productList.length > 0
                            ? productList.map((productItem) => (
                                  <ShoppingProductTile
                                      key={productItem._id}
                                      product={productItem}
                                      handleGetProductDetails={handleGetProductDetails}
                                      handleAddToCart={handleAddToCart}
                                  />
                              ))
                            : null}
                    </div>
                </div>
            </section>
            <ProductDetailsDialog
                open={openDetailsDialog}
                setOpen={setOpenDetailsDialog}
                productDetails={productDetails}
            />
        </div>
    );
}

export default ShoppingHome;