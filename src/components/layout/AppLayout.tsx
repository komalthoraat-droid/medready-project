import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { AIHealthNavigator } from "../AIHealthNavigator";
import { AlertCircle } from "lucide-react";

export const AppLayout = () => {
    return (
        <div className="min-h-screen bg-background relative selection:bg-primary/30 flex flex-col">
            {/* Abstract Background Decor */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none -z-10" />

            <Navbar />
            <main className="container mx-auto px-4 py-8 animate-slide-up flex-1">
                <Outlet />
            </main>

            {/* Permanent Responsible AI Disclaimer Footer */}
            <footer className="w-full bg-destructive/10 border-t border-destructive/20 py-4 mt-auto z-40 relative">
                <div className="container mx-auto px-4 flex items-center justify-center gap-3 text-center">
                    <AlertCircle className="w-5 h-5 text-destructive shrink-0" />
                    <p className="text-sm font-medium text-destructive">
                        <strong className="font-extrabold uppercase tracking-widest mr-2">Disclaimer:</strong>
                        This platform provides <span className="underline">Decision Support Only</span> at a confidence interval. It does NOT provide certified medical diagnosis or definitive treatment advice.
                        <strong> If patient is unstable, proceed to the nearest ER immediately.</strong>
                    </p>
                </div>
            </footer>

            <AIHealthNavigator />
        </div>
    );
};
