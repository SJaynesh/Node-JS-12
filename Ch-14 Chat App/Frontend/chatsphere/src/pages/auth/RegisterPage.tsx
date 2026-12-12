import { Link } from "react-router";

export default function RegisterPage() {
    return (
        <div className="flex w-full min-h-screen">

            {/* ================= LEFT SIDE (Branding & Visuals) ================= */}
            <div className="hidden lg:flex lg:w-[40%] relative bg-gradient-to-br from-blue-800 via-indigo-700 to-slate-900 overflow-hidden flex-col justify-between p-12 text-white">

                {/* Abstract Background Patterns (SVG) */}
                <div className="absolute inset-0 opacity-15 pointer-events-none">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path d="M0 100 C 20 80, 40 120, 100 40" stroke="white" strokeWidth="0.5" fill="none" />
                        <path d="M0 100 C 30 60, 60 100, 100 0" stroke="white" strokeWidth="0.5" fill="none" />
                        <path d="M-20 80 C 20 40, 50 80, 120 -20" stroke="white" strokeWidth="0.5" fill="none" />
                        <circle cx="80" cy="20" r="30" stroke="white" strokeWidth="0.5" fill="none" />
                        <circle cx="20" cy="80" r="40" stroke="white" strokeWidth="0.5" fill="none" />
                    </svg>
                </div>

                {/* Logo */}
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

                {/* Hero Text */}
                <div className="relative z-10 max-w-md">
                    <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
                        Join the <br />
                        Conversation 🚀
                    </h1>
                    <p className="text-base text-blue-100/80 leading-relaxed">
                        Create your account to start connecting with friends, teams, and communities. Your next great conversation starts here.
                    </p>
                </div>

                {/* Footer */}
                <div className="relative z-10 text-sm text-blue-200/50">
                    © {new Date().getFullYear()} ChatSphere. All rights reserved.
                </div>
            </div>

            {/* ================= RIGHT SIDE (Registration Form) ================= */}
            <div className="w-full lg:w-[60%] flex flex-col justify-center items-center px-6 sm:px-12 md:px-20 py-10 bg-slate-50 lg:bg-white relative">

                {/* Mobile Logo */}
                <div className="absolute top-8 left-8 lg:hidden flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                    </div>
                    <span className="text-xl font-bold text-slate-800">ChatSphere</span>
                </div>

                <div className="w-full max-w-xl">
                    {/* Heading */}
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">Create an Account</h2>
                        <p className="text-slate-500 text-sm">
                            Already have an account? <Link to="/login" className="font-semibold text-blue-600 hover:underline">Log in here</Link>.
                        </p>
                    </div>

                    <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>

                        {/* Avatar Upload Section (Creative touch) */}
                        <div className="flex items-center gap-5 pb-2">
                            <div className="relative group cursor-pointer">
                                <div className="w-20 h-20 rounded-full bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden group-hover:border-blue-500 transition-colors">
                                    {/* Placeholder icon (replace with image preview later) */}
                                    <svg className="w-8 h-8 text-slate-400 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div className="absolute bottom-0 right-0 w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                    </svg>
                                </div>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-800">Profile Picture</p>
                                <p className="text-xs text-slate-500 mt-0.5">Upload a JPG or PNG (max 2MB)</p>
                            </div>
                        </div>

                        {/* Grid for Name & Username */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
                                <input
                                    id="name"
                                    type="text"
                                    placeholder="John Doe"
                                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                />
                            </div>
                            <div>
                                <label htmlFor="username" className="block text-sm font-medium text-slate-700 mb-1.5">Username</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">@</span>
                                    <input
                                        id="username"
                                        type="text"
                                        placeholder="johndoe"
                                        className="w-full pl-9 pr-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Email & Phone */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="john@example.com"
                                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                />
                            </div>
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1.5">Phone Number</label>
                                <input
                                    id="phone"
                                    type="tel"
                                    placeholder="+1 (555) 000-0000"
                                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                            <input
                                id="password"
                                type="password"
                                placeholder="Create a strong password"
                                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            />
                            <p className="text-xs text-slate-500 mt-1.5">Must be at least 8 characters long.</p>
                        </div>

                        {/* Bio */}
                        <div>
                            <label htmlFor="bio" className="block text-sm font-medium text-slate-700 mb-1.5">Short Bio <span className="text-slate-400 font-normal">(Optional)</span></label>
                            <textarea
                                id="bio"
                                rows={3}
                                placeholder="Tell us a little about yourself..."
                                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-2">
                            <button
                                type="submit"
                                className="w-full py-3.5 px-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg transition-all duration-200 shadow-md flex items-center justify-center gap-2"
                            >
                                Create Account
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </button>
                        </div>
                    </form>

                    {/* Terms */}
                    <p className="mt-6 text-center text-xs text-slate-500">
                        By creating an account, you agree to our{" "}
                        <a href="#" className="font-semibold text-slate-700 hover:underline">Terms of Service</a> and{" "}
                        <a href="#" className="font-semibold text-slate-700 hover:underline">Privacy Policy</a>.
                    </p>
                </div>
            </div>
        </div>
    );
}