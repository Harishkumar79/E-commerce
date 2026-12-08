import CommonForm from "@/components/common/form";
import { loginFormControls } from "@/config";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginUser } from "@/store/auth-slices";
import { useToast } from "@/hooks/use-toast";

const initialState = {
    email: "",
    password: ""
}

function AuthLogin() {

    const [formData, setFormData] = useState(initialState);
    const dispatch = useDispatch();
    const {toast} = useToast();

    function onSubmit(event){
        event.preventDefault();

        dispatch(loginUser(formData)).then((data) => {
            if(data?.payload?.success){
                toast({
                    title : data?.payload?.message
                })
            }else{
                toast({
                    title : data?.payload?.message,
                    variant : "destructive"
                })
            }
        })
    }

    return (
        <div className="mx-auto w-full max-w-md space-y-5 sm:space-y-6 rounded-xl border bg-card p-5 sm:p-8 shadow-sm">
            <div className="text-center space-y-1.5">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                    Sign in to your account
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground">
                    Don&apos;t have an account?
                    <Link className="font-semibold ml-1.5 text-primary hover:underline" to={"/auth/register"}>
                        Sign Up
                    </Link>
                </p>
            </div>
            <CommonForm
                formControls={loginFormControls}
                buttonText={"Login"}
                formData={formData}
                setFormData={setFormData}
                onSubmit={onSubmit}
            />
        </div>
    );
}

export default AuthLogin;