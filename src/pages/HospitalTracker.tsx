import { useState, useEffect } from "react";
import { PhoneCall, Wind, Heart, Droplet, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { supabase } from "../lib/supabase";

interface HospitalData {
    id: string;
    name: string;
    distance: string;
    status: string;
    oxygen: number;
    ventilators: number;
    bloodStatus: Record<string, string>;
}

export default function HospitalTracker() {
    const [hospitals, setHospitals] = useState<HospitalData[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<"ALL" | "SERIOUS">("ALL");

    useEffect(() => {
        const fetchHospitals = async () => {
            setLoading(true);
            try {
                const { data: hospData, error: hospError } = await supabase
                    .from('hospitals')
                    .select(`
                        id, 
                        name, 
                        distance_from_user, 
                        is_accepting_critical,
                        readiness_score,
                        hospital_resources(resource_type, available),
                        blood_inventory(blood_type, status)
                    `);

                if (hospError) throw hospError;

                const mappedHospitals: HospitalData[] = (hospData as any[]).map((h) => {
                    const oxygen = h.hospital_resources?.find((r: any) => r.resource_type === 'oxygen')?.available || 0;
                    const ventilators = h.hospital_resources?.find((r: any) => r.resource_type === 'ventilators')?.available || 0;
                    
                    const bloodStatus: Record<string, string> = {};
                    h.blood_inventory?.forEach((b: any) => {
                        bloodStatus[b.blood_type] = b.status;
                    });

                    return {
                        id: h.id,
                        name: h.name,
                        distance: `${h.distance_from_user} km away`,
                        status: h.is_accepting_critical ? "ACCEPTING CRITICAL" : "AT CAPACITY",
                        oxygen,
                        ventilators,
                        bloodStatus
                    };
                });

                setHospitals(mappedHospitals);
            } catch (error) {
                console.error("Error fetching hospitals:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchHospitals();
    }, []);

    return (
        <div className="max-w-4xl mx-auto space-y-8 mt-4 mb-24 animate-in slide-in-from-bottom-8 duration-700">

            {/* Header & Filters */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
                <div>
                    <h1 className="text-[34px] font-extrabold font-heading text-white tracking-tight">Emergency Resources</h1>
                    <p className="text-[#64748B] text-[17px] font-medium tracking-wide">Real-time availability of critical resources at nearby hospitals</p>
                </div>

                <div className="flex bg-[#111318] border border-white/5 p-1.5 rounded-[18px]">
                    <button
                        onClick={() => setFilter("ALL")}
                        className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all ${filter === "ALL" ? "bg-[#00E5FF]/10 text-primary border border-primary/20" : "text-muted-foreground hover:text-white"
                            }`}
                    >
                        All Hospitals
                    </button>
                    <button
                        onClick={() => setFilter("SERIOUS")}
                        className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all ${filter === "SERIOUS" ? "bg-[#00E5FF]/10 text-primary border border-primary/20" : "text-muted-foreground hover:text-white"
                            }`}
                    >
                        Accepting Serious Patients
                    </button>
                </div>
            </div>

            {/* Hospital List */}
            <div className="space-y-6">
                {loading ? (
                    <div className="text-center py-20 text-muted-foreground animate-pulse">
                        Synchronizing global health resources...
                    </div>
                ) : hospitals.length === 0 ? (
                    <div className="text-center py-20 text-muted-foreground">
                        No hospital data available in network.
                    </div>
                ) : (
                    hospitals.map((hospital) => (
                        <div key={hospital.id} className="bg-card rounded-[28px] p-7 border border-white/[0.04] shadow-2xl relative">

                            {/* Top Row: Name, Status, Call */}
                            <div className="flex justify-between items-start mb-8">
                                <div>
                                    <div className="flex items-center gap-4 mb-1">
                                        <h3 className="text-[24px] font-bold font-heading text-white">{hospital.name}</h3>
                                        <span className={`px-3 py-1 text-xs font-bold tracking-wider rounded-full border ${hospital.status === "ACCEPTING CRITICAL"
                                                ? "bg-[#032418] border-[#044D30] text-[#00E676]"
                                                : "bg-[#2A060C] border-[#5E0C1B] text-[#FF3366]"
                                            }`}>
                                            {hospital.status}
                                        </span>
                                    </div>
                                    <p className="text-muted-foreground font-medium text-sm">{hospital.distance}</p>
                                </div>

                                <button className="flex items-center gap-2 bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 text-primary px-5 py-2.5 rounded-full border border-primary/20 font-semibold transition-colors">
                                    <PhoneCall className="w-4 h-4" /> Call
                                </button>
                            </div>

                            {/* Middle Row: Oxygen & Ventilators blocks */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                <div className="bg-[#161920] rounded-2xl p-5 border border-white/[0.02]">
                                    <div className="flex items-center gap-2 text-muted-foreground font-semibold mb-3">
                                        <Wind className="w-5 h-5 text-primary" /> Oxygen Cylinders
                                    </div>
                                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-bold border ${hospital.oxygen > 30 ? "bg-[#032418] border-[#044D30] text-[#00E676]" :
                                            hospital.oxygen > 0 ? "bg-[#261E01] border-[#523F01] text-[#FFB020]" :
                                                "bg-[#2A060C] border-[#5E0C1B] text-[#FF3366]"
                                        }`}>
                                        {hospital.oxygen > 30 ? <CheckCircle2 className="w-4 h-4" /> : hospital.oxygen > 0 ? <AlertCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                                        {hospital.oxygen}
                                    </div>
                                </div>

                                <div className="bg-[#161920] rounded-2xl p-5 border border-white/[0.02]">
                                    <div className="flex items-center gap-2 text-muted-foreground font-semibold mb-3">
                                        <Heart className="w-5 h-5 text-primary" /> Ventilators
                                    </div>
                                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-bold border ${hospital.ventilators > 10 ? "bg-[#032418] border-[#044D30] text-[#00E676]" :
                                            hospital.ventilators > 0 ? "bg-[#261E01] border-[#523F01] text-[#FFB020]" :
                                                "bg-[#2A060C] border-[#5E0C1B] text-[#FF3366]"
                                        }`}>
                                        {hospital.ventilators > 10 ? <CheckCircle2 className="w-4 h-4" /> : hospital.ventilators > 0 ? <AlertCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                                        {hospital.ventilators}
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Row: Blood Group Availability */}
                            <div>
                                <div className="flex items-center gap-2 text-muted-foreground font-medium mb-3">
                                    <Droplet className="w-5 h-5 text-[#FF3366]" /> Blood Group Availability
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {Object.entries(hospital.bloodStatus).map(([blood, status_key]) => (
                                        <div key={blood} className={`w-14 py-2 flex items-center justify-center rounded-xl text-sm font-bold border transition-colors ${status_key === "success" ? "bg-[#032418] border-[#044D30] text-[#00E676]" :
                                                status_key === "warning" ? "bg-[#261E01] border-[#523F01] text-[#FFB020]" :
                                                    "bg-[#2A060C] border-[#5E0C1B] text-[#FF3366]"
                                            }`}>
                                            {blood}
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
