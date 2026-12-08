import ProductImageUpload from "@/components/admin-view/image-upload";
import { Button } from "@/components/ui/button";
import { addFeatureImages, getFeatureImages } from "@/store/common-slice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

function AdminDashboard() {

    const [imageFile, setImageFile] = useState(null);
    const [uploadImageUrl, setUploadImageUrl] = useState(null);
    const [imageLoading, setImageLoading] = useState(false);
    const dispatch = useDispatch();
    const { featureImageList } = useSelector(state => state.commonFeature)

    // console.log(uploadImageUrl,"uploadImagesUrl");

    function handleUploadFeatureImage() {
        dispatch(addFeatureImages(uploadImageUrl)).then(data => {
            // console.log('data', data);
            if (data?.payload?.success) {
                dispatch(getFeatureImages());
                setImageFile(null);
                setUploadImageUrl('');
            }
        })
    }

    useEffect(() => {
        dispatch(getFeatureImages());
    }, [dispatch])

    // console.log('featureImageList', featureImageList);

    return (
        <div className="space-y-6">
            <div className="rounded-lg border bg-card p-4 sm:p-6 shadow-sm">
                <h1 className="text-lg sm:text-xl lg:text-2xl font-bold mb-1">
                    Featured Banner Images
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground">
                    Upload banner images shown on the storefront homepage slider.
                </p>
                <ProductImageUpload
                    imageFile={imageFile}
                    setImageFile={setImageFile}
                    uploadImageUrl={uploadImageUrl}
                    setUploadImageUrl={setUploadImageUrl}
                    setImageLoading={setImageLoading}
                    imageLoading={imageLoading}
                    isCustomStyling={true}
                />
                <Button
                    disabled={!uploadImageUrl || imageLoading}
                    onClick={handleUploadFeatureImage}
                    className="mt-4 w-full sm:w-auto sm:min-w-[160px] h-10 text-sm"
                >
                    Upload
                </Button>
            </div>

            <div>
                <h2 className="text-base sm:text-lg font-bold mb-3">
                    Uploaded Banners ({featureImageList?.length || 0})
                </h2>
                {featureImageList && featureImageList.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {featureImageList.map((featureImageItems, index) => (
                            <div
                                key={featureImageItems?._id || index}
                                className="relative overflow-hidden rounded-lg border bg-card shadow-sm"
                            >
                                <img
                                    src={featureImageItems.image}
                                    alt={`Feature banner ${index + 1}`}
                                    className="w-full h-[180px] sm:h-[220px] lg:h-[260px] object-cover"
                                />
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground rounded-lg border bg-card p-6 text-center">
                        No banner images uploaded yet.
                    </p>
                )}
            </div>
        </div>
    );
}

export default AdminDashboard;