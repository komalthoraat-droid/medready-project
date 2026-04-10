import { useState } from "react";
import { LogIn, UserPlus, Activity, ShieldCheck, Mail, Lock, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { toast } from "sonner";

export default function Auth() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [fullName, setFullName] = useState("");
    const [loading, setLoading] = useState(false);
    const [verificationSent, setVerificationSent] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isLogin) {
                const { data, error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                toast.success("Welcome back!");
                navigate("/");
            } else {
                const { data, error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            full_name: fullName,
                        },
                    },
                });
                if (error) throw error;

                if (data.session) {
                    toast.success("Account created successfully!");
                    navigate("/");
                } else {
                    setVerificationSent(true);
                    toast.success("Verification email sent!");
                }
            }
        } catch (error: any) {
            toast.error(error.message || "An error occurred during authentication");
        } finally {
            setLoading(false);
        }
    };

    if (verificationSent) {
        return (
            <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 relative overflow-hidden animate-in fade-in duration-700">
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00E5FF]/10 rounded-full blur-[120px] pointer-events-none" />
                <div className="max-w-md w-full space-y-8 bg-card border border-white/[0.04] p-10 rounded-[32px] shadow-2xl relative z-10 text-center backdrop-blur-3xl">
                    <div className="mx-auto w-16 h-16 rounded-[20px] bg-cyan-glow flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,229,255,0.3)]">
                        <Mail className="text-[#090A0C] w-8 h-8" />
                    </div>
                    <h2 className="text-[32px] font-black font-heading text-white tracking-tight">Check your email.</h2>
                    <p className="mt-4 text-muted-foreground font-medium leading-relaxed">
                        We've sent a verification link to <span className="text-white font-bold">{email}</span>. 
                        Please confirm your email to activate your MedReady account.
                    </p>
                    <button
                        onClick={() => { setVerificationSent(false); setIsLogin(true); }}
                        className="mt-8 w-full py-4 text-[17px] font-extrabold rounded-full text-[#090A0C] bg-[#00E5FF] hover:bg-[#00E5FF]/90 transition-all shadow-[0_0_20px_rgba(0,229,255,0.25)]"
                    >
                        Back to Login
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden animate-in fade-in duration-700">

            {/* Background Glowing Ambient Effects */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00E5FF]/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-md w-full space-y-8 bg-card border border-white/[0.04] p-10 rounded-[32px] shadow-2xl relative z-10 backdrop-blur-3xl">
                <div className="text-center">
                    <div className="mx-auto w-16 h-16 rounded-[20px] bg-cyan-glow flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,229,255,0.3)]">
                        <Activity className="text-[#090A0C] w-8 h-8" />
                    </div>
                    <h2 className="text-[32px] font-black font-heading text-white tracking-tight">
                        {isLogin ? "Welcome Back." : "Join MedReady."}
                    </h2>
                    <p className="mt-3 text-sm text-muted-foreground font-medium">
                        {isLogin
                            ? "Sign in to access your risk profiles and saved estimates."
                            : "Create an account to securely sync your hospital reports."}
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">

                        {!isLogin && (
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                                    <User className="h-5 w-5" />
                                </div>
                                <input
                                    type="text"
                                    required
                                    className="premium-input bg-[#161920] w-full pl-11 py-3 text-[15px]"
                                    placeholder="Full Name"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                />
                            </div>
                        )}

                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                                <Mail className="h-5 w-5" />
                            </div>
                            <input
                                type="email"
                                required
                                className="premium-input bg-[#161920] w-full pl-11 py-3 text-[15px]"
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                                <Lock className="h-5 w-5" />
                            </div>
                            <input
                                type="password"
                                required
                                minLength={6}
                                className="premium-input bg-[#161920] w-full pl-11 py-3 text-[15px]"
                                placeholder="Password (Min 6 characters)"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        {!isLogin && (
                            <p className="text-[11px] text-muted-foreground px-2">
                                * Password must be at least 6 characters long.
                            </p>
                        )}
                    </div>

                    {isLogin && (
                        <div className="flex items-center justify-end">
                            <div className="text-sm">
                                <a href="#" className="font-semibold text-primary hover:text-primary/80 transition-colors">
                                    Forgot your password?
                                </a>
                            </div>
                        </div>
                    )}

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full flex justify-center items-center py-4 px-4 border border-transparent text-[17px] font-extrabold rounded-full text-[#090A0C] bg-[#00E5FF] hover:bg-[#00E5FF]/90 transition-all shadow-[0_0_20px_rgba(0,229,255,0.25)] gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <span className="animate-spin h-5 w-5 border-2 border-[#090A0C] border-t-transparent rounded-full" />
                            ) : isLogin ? (
                                <><LogIn className="w-5 h-5" /> Sign In</>
                            ) : (
                                <><UserPlus className="w-5 h-5" /> Create Account</>
                            )}
                        </button>
                    </div>
                </form>

                <div className="relative mt-8">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-white/[0.04]" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-3 bg-card text-muted-foreground font-medium">
                            Enterprise Secure Login
                        </span>
                    </div>
                </div>

                <div className="mt-6 flex justify-center items-center text-muted-foreground text-xs font-bold gap-1 mb-6">
                    <ShieldCheck className="w-4 h-4 text-success" /> HIPAA Compliant Authentication
                </div>

                <div className="text-center border-t border-white/[0.04] pt-6 group">
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-sm font-semibold text-muted-foreground hover:text-white transition-colors flex items-center justify-center gap-2 w-full"
                    >
                        {isLogin ? "Don't have an account?" : "Already have an account?"}
                        <span className="text-primary group-hover:underline">
                            {isLogin ? "Sign up here" : "Sign in here"}
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}
