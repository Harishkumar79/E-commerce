import { useEffect, useRef } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { FileIcon, UploadCloudIcon, XIcon } from "lucide-react";
import { Button } from "../ui/button";
import axios from "axios";
import { Skeleton } from "../ui/skeleton";

function ProductImageUpload({ imageFile, setImageFile, uploadImageUrl, setUploadImageUrl, imageLoading, setImageLoading , isEditMode , isCustomStyling = false}) {
    const inputRef = useRef(null);

    function handleImageFileChange(event) {
        // console.log(event.target.files);
        const selectedFile = event.target.files?.[0];
        if (selectedFile) setImageFile(selectedFile);
    }

    function handleDragOver(event) {
        event.preventDefault();
    }

    function handleDrop(event) {
        event.preventDefault();
        const droppedFile = event.dataTransfer.files?.[0];
        if (droppedFile) setImageFile(droppedFile);
    }

    function handleRemoveImage() {
        setImageFile(null);
        setUploadImageUrl(null);
        if (inputRef.current) {
            inputRef.current.value = "";
        }
    }

    // console.log(imageFile);

    async function uploadImageToCloudinary() {
        try {
            setImageLoading(true);
            const data = new FormData();
            data.append("my_file", imageFile);
            const responce = await axios.post(`${import.meta.env.VITE_API_URL}/api/admin/products/upload-image`, data);

            if (responce?.data?.success) {
                setUploadImageUrl(responce.data.result.url);
            }
        } finally {
            setImageLoading(false);
        }
    }

    useEffect(() => {
        if (imageFile !== null) {
            uploadImageToCloudinary();
        }
    }, [imageFile]);

    return (
        <div className={`w-full mt-4 ${isCustomStyling ? "" : "max-w-md mx-auto"}`}>
            <Label htmlFor="image-upload" className="text-sm sm:text-base font-semibold mb-2 block">
                Upload Image
            </Label>
            <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className={`${isEditMode ? "opacity-60" : ""} border-2 border-dashed rounded-lg p-3.5 sm:p-4 bg-background`}
            >
                <Input
                    id="image-upload"
                    type="file"
                    className="hidden"
                    ref={inputRef}
                    onChange={handleImageFileChange}
                    disabled={isEditMode}
                />
                {!imageFile ? (
                    <Label
                        htmlFor="image-upload"
                        className={`${
                            isEditMode ? "cursor-not-allowed" : "cursor-pointer"
                        } flex flex-col items-center justify-center h-28 sm:h-32 text-center px-2`}
                    >
                        <UploadCloudIcon className="w-8 h-8 sm:w-10 sm:h-10 text-muted-foreground mb-2" />
                        <span className="text-xs sm:text-sm text-muted-foreground">
                            Drag &amp; drop or click to upload image
                        </span>
                    </Label>
                ) : imageLoading ? (
                    <Skeleton className="h-10 bg-gray-100" />
                ) : (
                    <div className="flex items-center justify-between gap-2 min-w-0">
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                            <FileIcon className="w-6 h-6 sm:w-7 sm:h-7 text-primary shrink-0" />
                            <p className="text-xs sm:text-sm font-medium truncate">{imageFile.name}</p>
                        </div>
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground"
                            onClick={handleRemoveImage}
                        >
                            <XIcon className="w-4 h-4" />
                            <span className="sr-only">Remove File</span>
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ProductImageUpload;
