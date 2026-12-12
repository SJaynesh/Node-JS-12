import { Link, useNavigate } from "react-router";

export default function ForgotPasswordPage() {
    const navigate = useNavigate();
    return (
        <div className="flex w-full min-h-screen">

            {/* ================= LEFT SIDE (Branding & Visuals) ================= */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-indigo-700 via-blue-600 to-blue-800 overflow-hidden flex-col justify-between p-12 text-white">

                {/* Abstract Background Patterns (SVG) */}
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path d="M0 100 C 20 80, 40 120, 100 40" stroke="white" strokeWidth="0.5" fill="none" />
                        <path d="M0 100 C 30 60, 60 100, 100 0" stroke="white" strokeWidth="0.5" fill="none" />
                        <path d="M-20 80 C 20 40, 50 80, 120 -20" stroke="white" strokeWidth="0.5" fill="none" />
                        <path d="M10 110 C 40 80, 70 100, 110 20" stroke="white" strokeWidth="0.5" fill="none" />
                    </svg>
                </div>

                {/* Logo Top Left */}
                <div className="relative z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                        </div>
                        <span className="text-2xl font-bold tracking-tight">ChatSphere</span>
                    </div>
                </div>

                {/* Main Hero Text */}
                <div className="relative z-10 max-w-lg">
                    <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
                        Don't worry, <br />
                        we got you! 🔐
                    </h1>
                    <p className="text-lg text-blue-100/90 leading-relaxed">
                        It happens to the best of us. Enter your email and we'll help you get back into your conversations in no time.
                    </p>
                </div>

                {/* Footer Text Bottom */}
                <div className="relative z-10 text-sm text-blue-200/60">
                    © {new Date().getFullYear()} ChatSphere. All rights reserved.
                </div>
            </div>

            {/* ================= RIGHT SIDE (Forgot Password Form) ================= */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center items-center px-6 sm:px-12 md:px-24 bg-white relative">

                {/* Mobile Logo */}
                <div className="absolute top-8 left-8 lg:hidden flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                    </div>
                    <span className="text-xl font-bold text-slate-800">ChatSphere</span>
                </div>

                <div className="w-full max-w-md">
                    {/* Icon */}
                    <div className="mb-6">
                        <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center border border-blue-100">
                            <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                            </svg>
                        </div>
                    </div>

                    {/* Heading */}
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">Forgot Password?</h2>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            No worries! Just enter the email address associated with your account and we'll send you a link to reset your password.
                        </p>
                    </div>

                    {/* Form */}
                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>

                        {/* Email Input */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                Email Address
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </span>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all"
                                />
                            </div>
                        </div>

                        {/* Send Reset Link Button */}
                        <button
                            type="submit"
                            onClick={() => navigate('/otp')}
                            className="w-full py-3.5 px-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg transition-all duration-200 shadow-md flex items-center justify-center gap-2"
                        >
                            Send Reset Link
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative flex items-center py-6">
                        <div className="flex-grow border-t border-slate-200"></div>
                        <span className="flex-shrink-0 mx-4 text-slate-400 text-sm">or</span>
                        <div className="flex-grow border-t border-slate-200"></div>
                    </div>

                    {/* Back to Login */}
                    <Link
                        to="/login"
                        className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold rounded-lg transition-all duration-200"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Login
                    </Link>

                    {/* Footer Note */}
                    <p className="mt-8 text-center text-sm text-slate-500">
                        Still having trouble?{" "}
                        <a href="#" className="font-semibold text-blue-600 hover:underline">
                            Contact Support
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}