import { useEffect, useState } from "react";
import CommonForm from "../common/form";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { addressFormControls } from "@/config";
import { useDispatch, useSelector } from "react-redux";
import { addNewAddress, deleteAddress, editAddress, fetchAddress } from "@/store/shop/address-slice";
import AddressCard from "./address-card";
import { useToast } from "@/hooks/use-toast";


const initialAddressFormData = {
    address: "",
    city: "",
    phone: "",
    pincode: "",
    notes: ""
}

function Address({setCurrentSelectedAddress , selectedId}) {

    const [formData, setFormData] = useState(initialAddressFormData);
    const [currentEditedId, setCurrentEditedId] = useState(null);
    const dispatch = useDispatch();
    const { user } = useSelector(state => state.auth);
    const { addressList } = useSelector(state => state.shopAddress);
    const {toast} = useToast();

    function handleManageAddress(event) {
        event.preventDefault();

        if(addressList.length >= 3 && currentEditedId === null){
            setFormData(initialAddressFormData);
            toast({
                title : "You can add only 3 addresses",
                variant : "destructive"
            })

            return;
        }


        currentEditedId !== null ? dispatch(editAddress({userId : user?.id , addressId : currentEditedId,formData})).then(data => {
            if (data?.payload?.success) {
                dispatch(fetchAddress(user?.id));
                setCurrentEditedId(null);
                setFormData(initialAddressFormData);
                toast({
                    title : "Address updated successfully"
                })
            }
        }) :

        dispatch(addNewAddress({
            ...formData,
            userId: user?.id
        })).then(data => {
            if (data?.payload?.success) {
                dispatch(fetchAddress(user?.id));
                setFormData(initialAddressFormData);
                toast({
                    title : "Address added successfully"
                })
            }
        })
    }

    function isFormValid() {
        return Object.keys(formData).map((key) => formData[key].trim() !== "").every((item) => item);
    }

    function handleEditAddress(getCurrentAddress) {

        setCurrentEditedId(getCurrentAddress?._id)

        setFormData({
            ...formData,
            address: getCurrentAddress?.address,
            city: getCurrentAddress?.city,
            phone: getCurrentAddress?.phone,
            pincode: getCurrentAddress?.pincode,
            notes: getCurrentAddress?.notes

        })
    }

    function handleDeleteAddress(getCurrentAddress) {
        // console.log('getCurrentAddress', getCurrentAddress);

        dispatch(deleteAddress({ userId: user?.id, addressId: getCurrentAddress._id })
        ).then(data => {
            if (data.payload?.success) {
                dispatch(fetchAddress(user?.id));
                toast({
                    title : "Address deleted successfully",
                })    
            }
        })
    }

    useEffect(() => {
        dispatch(fetchAddress(user?.id));
    }, [dispatch]);



    return (
        <Card className="overflow-hidden">
            {addressList && addressList.length > 0 ? (
                <div className="p-3 sm:p-5 pb-0 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {addressList.map((singleAddressItem) => (
                        <AddressCard
                            selectedId={selectedId}
                            handleDeleteAddress={handleDeleteAddress}
                            key={singleAddressItem._id}
                            addressInfo={singleAddressItem}
                            handleEditAddress={handleEditAddress}
                            setCurrentSelectedAddress={setCurrentSelectedAddress}
                        />
                    ))}
                </div>
            ) : null}
            <CardHeader className="p-4 sm:p-6 pb-3">
                <CardTitle className="text-lg sm:text-xl font-bold">
                    {currentEditedId !== null ? "Edit Address" : "Add New Address"}
                </CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0 space-y-3">
                <CommonForm
                    formControls={addressFormControls}
                    setFormData={setFormData}
                    buttonText={currentEditedId !== null ? "Update Address" : "Add Address"}
                    formData={formData}
                    onSubmit={handleManageAddress}
                    isBtnDisable={!isFormValid()}
                />
            </CardContent>
        </Card>
    );
}

export default Address;