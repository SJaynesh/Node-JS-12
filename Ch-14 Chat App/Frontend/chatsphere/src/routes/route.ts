import { createBrowserRouter } from "react-router";
import App from "../App";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";
import OtpPage from "../pages/auth/OTPPage";
import ChangePasswordPage from "../pages/auth/ChangePasswordPage";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: App,
        children: [
            {
                path: 'register',
                Component: RegisterPage
            },
            {
                path: 'login',
                Component: LoginPage
            },
            {
                path: 'forgot_password',
                Component: ForgotPasswordPage
            },
            {
                path: 'otp',
                Component: OtpPage
            },
            {
                path: 'change_password',
                Component: ChangePasswordPage
            },
        ]
    }
]);