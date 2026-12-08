import ProductImageUpload from "@/components/admin-view/image-upload";
import AdminProductTile from "@/components/admin-view/product-tile";
import CommonForm from "@/components/common/form";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { addProductFormControls } from "@/config";
import { useToast } from "@/hooks/use-toast";
import { addNewProduct, deleteProduct, editProduct, fetchAllProduct } from "@/store/admin/products-slice";
import { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const initialFormData = {
    image: null,
    title: "",
    description: "",
    category: "",
    brand: "",
    price: "",
    salePrice: "",
    totalStock: ""
}

function AdminProducts() {
    const [openCreateproductsDialog, setOpenCreateproductsDialog] = useState(false);
    const [formData, setFormData] = useState(initialFormData);
    const [imageFile, setImageFile] = useState(null);
    const [uploadImageUrl, setUploadImageUrl] = useState(null);
    const [imageLoading, setImageLoading] = useState(false);
    const [currentEditedId, setCurrentEditedId] = useState(null);
    const { productList } = useSelector((state) => state.adminProducts);
    const dispatch = useDispatch();
    const { toast } = useToast();

    function onSubmit(event) {
        event.preventDefault();

        currentEditedId !== null ? dispatch(editProduct({
            id: currentEditedId,
            formData
        })).then((data) => {
            // console.log(data , "edit");
            if (data?.payload?.success) {
                dispatch(fetchAllProduct());
                setFormData(initialFormData);
                setOpenCreateproductsDialog(false);
                setCurrentEditedId(null);
                toast({ title: "Product Edit" });
            }
        })
        : dispatch(
            addNewProduct({
                ...formData,
                image: uploadImageUrl,
            })
        ).then((data) => {
            if (data?.payload?.success) {
                dispatch(fetchAllProduct());
                setImageFile(null);
                setFormData(initialFormData);
                setOpenCreateproductsDialog(false);
                toast({ title: "Product added successfully" });
            }
        })
            .catch((error) => {
                toast({
                    title: "Error",
                    description: "Failed to add product.",
                    variant: "error",
                });
            });
    }

    function handleDelete(getCurrentProductId){
        dispatch(deleteProduct(getCurrentProductId)).then(data =>{
            if(data?.payload.success){
                dispatch(fetchAllProduct());
            }
        })
    }

    function isFormValid(){
        return Object.keys(formData).map(key => formData[key] !== '').every(item => item);
    }

    useEffect(() => {
        dispatch(fetchAllProduct());
    }, [dispatch]);

    return (
        <Fragment>
            <div className="mb-5 w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h1 className="text-lg sm:text-xl lg:text-2xl font-bold">Products</h1>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                        Manage your product catalog ({productList?.length || 0} items)
                    </p>
                </div>
                <Button
                    className="w-full sm:w-auto h-10 text-sm"
                    onClick={() => setOpenCreateproductsDialog(true)}
                >
                    Add New Product
                </Button>
            </div>

            {/* Product List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                {productList && productList.length > 0 ? (
                    productList.map((productItem) => (
                        <AdminProductTile
                            setCurrentEditedId={setCurrentEditedId}
                            setFormData={setFormData}
                            setOpenCreateproductsDialog={setOpenCreateproductsDialog}
                            key={productItem._id}
                            product={productItem}
                            handleDelete={handleDelete}
                        />
                    ))
                ) : (
                    <p className="col-span-full rounded-lg border bg-card py-10 text-center text-sm sm:text-base text-muted-foreground">
                        No products available yet.
                    </p>
                )}
            </div>

            <Sheet
                open={openCreateproductsDialog}
                onOpenChange={() => {
                    setOpenCreateproductsDialog(false);
                    setCurrentEditedId(null);
                    setFormData(initialFormData);
                }}
            >
                <SheetContent side="right" className="w-[92vw] sm:max-w-md overflow-y-auto p-4 sm:p-6">
                    <SheetHeader className="text-left">
                        <SheetTitle className="text-lg sm:text-xl font-bold">
                            {currentEditedId !== null ? "Edit Product" : "Add New Product"}
                        </SheetTitle>
                        <SheetDescription className="sr-only">
                            Fill in product details and upload an image
                        </SheetDescription>
                    </SheetHeader>
                    <ProductImageUpload
                        imageFile={imageFile}
                        setImageFile={setImageFile}
                        uploadImageUrl={uploadImageUrl}
                        setUploadImageUrl={setUploadImageUrl}
                        setImageLoading={setImageLoading}
                        imageLoading={imageLoading}
                        isEditMode={currentEditedId !== null}
                    />
                    <div className="py-5">
                        <CommonForm
                            onSubmit={onSubmit}
                            formData={formData}
                            setFormData={setFormData}
                            formControls={addProductFormControls}
                            buttonText={currentEditedId !== null ? "Update Product" : "Add Product"}
                            isBtnDisable={!isFormValid()}
                        />
                    </div>
                </SheetContent>
            </Sheet>
        </Fragment>
    );
}

export default AdminProducts;
