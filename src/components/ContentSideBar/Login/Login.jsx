import { useForm } from "react-hook-form";
import MyButton from "../../Button/Button";
import { zodResolver } from "@hookform/resolvers/zod";
import InputCommon from "@components/InputCommon/InputCommon";
import style from "./styles.module.scss";
import { loginSchema } from "@schemas/authSchema";
import { useContext, useEffect, useState } from "react";
import { ToastContext } from "@contexts/ToastProvider";
import { register } from "@apis/authService";
import { signIn } from "@apis/authService";
import Cookies from "js-cookie";

import { StoreContext } from "@contexts/StoreProvider";
import { SideBarContext } from "@contexts/SideBar";

function Login() {
    const [isRegister, setIsRegister] = useState(false);
    const { setUserId } = useContext(StoreContext);
    const { setIsOpen, handleGetListProductCart } = useContext(SideBarContext);
    const { container, title, boxRemember, btnLogin, lostPw } = style;
    const { toast } = useContext(ToastContext);

    const form = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });
    const handleToggle = () => {
        setIsRegister(!isRegister);
    };
    const onSubmit = async (value) => {
        try {
            const { email: username, password } = value;
            if (isRegister) {
                await register({ username, password })
                    .then((res) => {
                        toast.success(
                            res.data?.message || "Đăng ký thành công!"
                        );
                    })
                    .catch((err) => {
                        toast.error(err.response?.data?.message);
                    });
            } else if (!isRegister) {
                await signIn({ username, password })
                    .then((res) => {
                        const { id, refreshToken, token } = res.data;
                        setIsOpen(false);
                        Cookies.set("id", id);
                        Cookies.set("token", token);
                        Cookies.set("refreshToken", refreshToken);
                        setUserId(id);
                        handleGetListProductCart(id, "cart");
                    })
                    .catch((err) => {
                        console.log(err.response?.data?.message);
                    });
            }
        } catch (error) {
            console.error("loi dang nhap:", error);
        }
    };
    const {
        handleSubmit,
        formState: { isSubmitting },
    } = form;

    return (
        <div className={container}>
            <div className={title}>{isRegister ? "SIGN UP" : "SIGN IN"}</div>

            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <InputCommon
                        id='email'
                        label='Email'
                        type='text'
                        isRequired
                        form={form}
                    />
                    <InputCommon
                        id='password'
                        label='Password'
                        type='password'
                        isRequired
                        form={form}
                    />
                    {isRegister && (
                        <InputCommon
                            id='confirmPassword'
                            label='Confirm Password'
                            type='password'
                            isRequired
                            form={form}
                        />
                    )}
                </div>
                {!isRegister && (
                    <div className={boxRemember}>
                        <input type='checkbox' id='rememberMe' />
                        <label htmlFor='rememberMe'>Remember me</label>
                    </div>
                )}

                <MyButton
                    content={
                        isSubmitting
                            ? "LOADING ..."
                            : isRegister
                              ? "REGISTER"
                              : "LOGIN"
                    }
                    className={btnLogin}
                    disabled={isSubmitting}
                />

                <MyButton
                    content={
                        isRegister
                            ? "Already have an account?"
                            : "Don't have an account"
                    }
                    className={btnLogin}
                    disabled={isSubmitting}
                    type='button'
                    onClick={handleToggle}
                />
            </form>

            {!isRegister && <div className={lostPw}>Lost your password?</div>}
        </div>
    );
}

export default Login;
