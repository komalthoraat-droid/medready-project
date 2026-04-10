import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Star, MapPin, Building, ShieldCheck } from "lucide-react";
import { supabase } from "../lib/supabase";

interface ResultData {
    id: string;
    name: string;
    specialty: string;
    rating: number;
    distance: string;
    tier: string;
    confidence: number;
}

export default function HospitalResults() {
    const [hospitals, setHospitals] = useState<ResultData[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHospitals = async () => {
            setLoading(true);
            try {
                const { data, error } = await supabase
                    .from('hospitals')
                    .select('*');

                if (error) throw error;

                const mapped: ResultData[] = (data as any[]).map((h) => ({
                    id: h.id,
                    name: h.name,
                    specialty: "Network Provider",
                    rating: (h.readiness_score / 20).toFixed(1) as any, // Mock rating from readiness
                    distance: `${h.distance_from_user} km`,
                    tier: h.readiness_score > 80 ? "Premium" : "Standard",
                    confidence: h.readiness_score
                }));

                setHospitals(mapped);
            } catch (error) {
                console.error("Error fetching results:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchHospitals();
    }, []);

    return (
        <div className="space-y-10 max-w-6xl mx-auto mb-24 animate-in slide-in-from-bottom-8 duration-700">

            <div className="flex flex-col gap-1 items-start">
                <h1 className="text-[34px] font-extrabold font-heading text-white tracking-tight">Recommended Providers</h1>
                <p className="text-[#64748B] text-[17px] font-medium tracking-wide">Ranked by AI confidence score based on your query</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {loading ? (
                    <div className="col-span-2 text-center py-20 text-muted-foreground animate-pulse">
                        Ranking network providers by AI confidence...
                    </div>
                ) : hospitals.map((hospital) => (
                    <div key={hospital.id} className="bg-card rounded-[24px] p-7 border border-white/[0.04] hover:border-primary/20 transition-all hover:-translate-y-1 shadow-2xl relative overflow-hidden group">

                        {/* Top Row */}
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-[22px] font-bold font-heading text-white">{hospital.name}</h3>
                                <p className="text-muted-foreground text-sm font-medium mt-1">{hospital.specialty}</p>
                            </div>

                            <div className="flex flex-col items-end">
                                <span className="text-[40px] leading-none font-black font-heading text-primary drop-shadow-[0_0_12px_rgba(0,229,255,0.25)]">
                                    {hospital.confidence}%
                                </span>
                                <span className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground/80 uppercase mt-1">
                                    CONFIDENCE
                                </span>
                            </div>
                        </div>

                        {/* Stars Row */}
                        <div className="flex items-center gap-1 mb-8">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                    key={star}
                                    className={`w-5 h-5 ${star <= Math.floor(hospital.rating) ? "fill-[#FACC15] text-[#FACC15]" : "fill-transparent text-[#334155]"}`}
                                />
                            ))}
                            <span className="text-[#94A3B8] font-semibold text-[15px] ml-2 mt-[2px]">{hospital.rating}</span>
                        </div>

                        {/* Bottom Row */}
                        <div className="flex justify-between items-end mt-auto pt-4 relative z-10">
                            <div className="flex items-center gap-2 text-muted-foreground font-medium">
                                <MapPin className="w-5 h-5" />
                                <span className="text-[15px]">{hospital.distance}</span>
                            </div>

                            <div className="flex items-center gap-2 px-4 py-2 border border-[#00E5FF]/20 bg-[#00E5FF]/5 rounded-full text-primary">
                                <Building className="w-4 h-4" />
                                <span className="text-sm font-semibold">{hospital.tier}</span>
                            </div>
                        </div>

                    </div>
                ))}
            </div>

        </div>
    );
}
