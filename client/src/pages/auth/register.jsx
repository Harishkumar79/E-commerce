import CommonForm from "@/components/common/form";
import { registerFormControls } from "@/config";
import { useToast } from "@/hooks/use-toast";
import { registerUser } from "@/store/auth-slices";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

const initialState = {
    userName: "",
    email: "",
    password: ""
}

function AuthRegister() {

    const [formData, setFormData] = useState(initialState);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {toast} = useToast();

    function onSubmit(event){
        event.preventDefault(); 
        dispatch(registerUser(formData)).then((data)=>{
            
            // console.log(data)
            if(data?.payload?.success){
                toast({
                    title:data?.payload?.message,
                    description : "login to use account"
                });
                navigate("/auth/login");
            }else{
                toast({
                    title:data?.payload?.message,
                    variant : "destructive"
                });
            }
        });
    }

    // console.log(formData);

    return (
        <div className="mx-auto w-full max-w-md space-y-5 sm:space-y-6 rounded-xl border bg-card p-5 sm:p-8 shadow-sm">
            <div className="text-center space-y-1.5">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                    Create new account
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground">
                    Already have an account?
                    <Link className="font-semibold ml-1.5 text-primary hover:underline" to={"/auth/login"}>
                        Login
                    </Link>
                </p>
            </div>
            <CommonForm
                formControls={registerFormControls}
                buttonText={"Sign Up"}
                formData={formData}
                setFormData={setFormData}
                onSubmit={onSubmit}
            />
        </div>
    );
}

export default AuthRegister;