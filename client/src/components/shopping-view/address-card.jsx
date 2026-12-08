import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Label } from "../ui/label";


function AddressCard({ addressInfo, handleDeleteAddress, handleEditAddress, setCurrentSelectedAddress, selectedId }) {
    const isSelected = selectedId?._id === addressInfo?._id;

    return (
        <Card
            onClick={setCurrentSelectedAddress ? () => setCurrentSelectedAddress(addressInfo) : undefined}
            className={`flex flex-col h-full transition-all ${
                setCurrentSelectedAddress ? "cursor-pointer hover:border-primary/70" : ""
            } ${isSelected ? "border-2 border-primary ring-2 ring-primary/20" : "border border-border"}`}
        >
            <CardContent className="grid p-3.5 sm:p-4 gap-2 flex-1 text-sm">
                <Label className="leading-snug break-words">
                    <span className="font-semibold">Address:</span> {addressInfo?.address}
                </Label>
                <Label className="leading-snug break-words">
                    <span className="font-semibold">City:</span> {addressInfo?.city}
                </Label>
                <Label className="leading-snug break-words">
                    <span className="font-semibold">Phone:</span> {addressInfo?.phone}
                </Label>
                <Label className="leading-snug break-words">
                    <span className="font-semibold">Pincode:</span> {addressInfo?.pincode}
                </Label>
                <Label className="leading-snug break-words">
                    <span className="font-semibold">Notes:</span> {addressInfo?.notes}
                </Label>
            </CardContent>
            <CardFooter className="flex items-center gap-2 p-3 sm:p-4 pt-0">
                <Button
                    type="button"
                    variant="outline"
                    className="flex-1 h-9 text-xs sm:text-sm"
                    onClick={(e) => {
                        e.stopPropagation();
                        handleEditAddress(addressInfo);
                    }}
                >
                    Edit
                </Button>
                <Button
                    type="button"
                    className="flex-1 h-9 text-xs sm:text-sm"
                    onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteAddress(addressInfo);
                    }}
                >
                    Delete
                </Button>
            </CardFooter>
        </Card>
    );
}

export default AddressCard;