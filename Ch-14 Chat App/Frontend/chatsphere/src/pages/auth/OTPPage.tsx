import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router";

export default function OtpPage() {
    const navigate = useNavigate();
    const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
    const [timeLeft, setTimeLeft] = useState(120); // 2 minutes = 120 seconds
    const [isResending, setIsResending] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    // Countdown Timer Logic
    useEffect(() => {
        if (timeLeft <= 0) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

    // Format time as MM:SS
    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
    };

    // Handle Input Change
    const handleChange = (index: number, value: string) => {
        if (!/^\d*$/.test(value)) return; // Only allow digits
        const newOtp = [...otp];
        newOtp[index] = value.slice(-1); // Take last character
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    // Handle Backspace
    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    // Handle Paste
    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
        if (pastedData) {
            const newOtp = [...otp];
            pastedData.split("").forEach((char, i) => {
                if (i < 6) newOtp[i] = char;
            });
            setOtp(newOtp);
            // Focus last filled input
            const nextIndex = Math.min(pastedData.length, 5);
            inputRefs.current[nextIndex]?.focus();
        }
    };

    // Handle Resend
    const handleResend = () => {
        setIsResending(true);
        setOtp(["", "", "", "", "", ""]);
        setTimeLeft(120);
        inputRefs.current[0]?.focus();
        // Simulate API call
        setTimeout(() => setIsResending(false), 1000);
    };

    // Handle Verify
    const handleVerify = (e: React.FormEvent) => {
        e.preventDefault();
        const code = otp.join("");
        if (code.length === 6) {
            // Add your verification logic here
            console.log("Verifying OTP:", code);
        }
    };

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
                        Almost <br />
                        there! ✨
                    </h1>
                    <p className="text-lg text-blue-100/90 leading-relaxed">
                        We've sent a verification code to your email. Enter it to securely access your ChatSphere account.
                    </p>
                </div>

                {/* Footer Text Bottom */}
                <div className="relative z-10 text-sm text-blue-200/60">
                    © {new Date().getFullYear()} ChatSphere. All rights reserved.
                </div>
            </div>

            {/* ================= RIGHT SIDE (OTP Form) ================= */}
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
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                    </div>

                    {/* Heading */}
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">Verify Your Email</h2>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Enter the 6-digit code sent to your email address.
                        </p>
                    </div>

                    {/* OTP Form */}
                    <form className="space-y-6" onSubmit={handleVerify}>

                        {/* 6 Digit Input Boxes */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-3">
                                Enter Verification Code
                            </label>
                            <div className="flex items-center justify-between gap-2 sm:gap-3">
                                {otp.map((digit, index) => (
                                    <input
                                        key={index}
                                        ref={(el: any) => (inputRefs.current[index] = el)}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={1}
                                        value={digit}
                                        onChange={(e) => handleChange(index, e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(index, e)}
                                        onPaste={handlePaste}
                                        className={`w-full h-14 sm:h-16 text-center text-2xl font-bold rounded-xl border-2 outline-none transition-all duration-200
                      ${digit
                                                ? "border-blue-500 bg-blue-50/50 text-blue-700"
                                                : "border-slate-200 bg-slate-50 text-slate-800 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                            }`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Verify Button */}
                        <button
                            type="submit"
                            disabled={otp.join("").length !== 6}
                            onClick={() => navigate("/change_password")}
                            className="w-full py-3.5 px-4 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-200 shadow-md flex items-center justify-center gap-2"
                        >
                            Verify & Continue
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </button>
                    </form>

                    {/* Resend Section */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-slate-500">
                            Didn't receive the code?{" "}
                            {timeLeft > 0 ? (
                                <span className="text-slate-400 font-medium">
                                    Resend in {formatTime(timeLeft)}
                                </span>
                            ) : (
                                <button
                                    type="button"
                                    onClick={handleResend}
                                    disabled={isResending}
                                    className="font-semibold text-blue-600 hover:text-blue-700 hover:underline transition-colors disabled:opacity-50"
                                >
                                    {isResending ? "Sending..." : "Resend OTP"}
                                </button>
                            )}
                        </p>
                    </div>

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
                        Wrong email address?{" "}
                        <Link to="/register" className="font-semibold text-blue-600 hover:underline">
                            Change it here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}