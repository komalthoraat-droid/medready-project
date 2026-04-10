import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, HeartPulse, PhoneCall, Wind, Heart, Droplet, CheckCircle2, AlertCircle, XCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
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

export default function Dashboard() {
    const { t } = useLanguage();
    const [symptom, setSymptom] = useState("");
    const navigate = useNavigate();
    const [filter, setFilter] = useState<"ALL" | "SERIOUS">("ALL");
    const [hospitals, setHospitals] = useState<HospitalData[]>([]);
    const [loading, setLoading] = useState(true);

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
                        status: h.readiness_score > 80 ? "dash.er.status.critical" : "dash.er.status.capacity",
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

        // Real-time subscription
        const channels = supabase.channel('hospital-updates')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'hospital_resources' }, fetchHospitals)
            .on('postgres_changes', { event: '*', schema: 'public', table: 'blood_inventory' }, fetchHospitals)
            .subscribe();

        return () => {
            supabase.removeChannel(channels);
        };
    }, []);

    const handleSearch = () => {
        if (!symptom.trim()) return;
        navigate(`/results?q=${encodeURIComponent(symptom)}`);
    };

    return (
        <div className="space-y-16 mt-12 mb-24 animate-in fade-in duration-700">

            {/* 1. HERO SECTION & SMART ALGORITHM SEARCH */}
            <section className="max-w-4xl mx-auto text-center space-y-8 px-4 pt-12 pb-8">

                <h1 className="text-[64px] leading-[1.1] font-extrabold font-heading text-white tracking-tight">
                    {t('dash.hero.title1')} <span className="text-[#00E5FF]">{t('dash.hero.title2')}</span>
                </h1>

                <p className="text-[#64748B] text-xl font-medium max-w-2xl mx-auto tracking-wide">
                    {t('dash.hero.sub')}
                </p>

                {/* NLP Search Bar with Cyan Glow */}
                <div className="relative max-w-[800px] mx-auto mt-12 mb-6">
                    <div className="absolute inset-0 bg-[#00E5FF]/20 blur-[50px] rounded-full pointer-events-none" />
                    <div className="relative bg-[#111318] w-full p-2.5 rounded-full border border-white/[0.08] shadow-2xl flex flex-col md:flex-row gap-3 transition-colors">
                        <div className="flex-1 flex items-center bg-transparent px-6 py-3">
                            <Search className="w-6 h-6 text-muted-foreground shrink-0 mr-4" strokeWidth={2.5} />
                            <input
                                type="text"
                                className="w-full bg-transparent border-none text-white text-[19px] focus:outline-none placeholder:text-[#475569] font-medium"
                                placeholder={t('dash.search.placeholder')}
                                value={symptom}
                                onChange={(e) => setSymptom(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            />
                        </div>
                        <button
                            onClick={handleSearch}
                            className="bg-[#00E5FF] hover:bg-[#00E5FF]/90 text-[#090A0C] font-extrabold text-[17px] px-8 py-4 rounded-full transition-all flex items-center gap-2 justify-center shrink-0"
                        >
                            <HeartPulse className="w-5 h-5 fill-[#090A0C]/20" /> {t('dash.search.btn')}
                        </button>
                    </div>
                </div>

                {/* Quick Action Pills */}
                <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
                    {[
                        { key: "dash.pill.chest", label: t('dash.pill.chest') },
                        { key: "dash.pill.knee", label: t('dash.pill.knee') },
                        { key: "dash.pill.maternity", label: t('dash.pill.maternity') },
                        { key: "dash.pill.eye", label: t('dash.pill.eye') }
                    ].map((tag) => (
                        <button key={tag.key} onClick={() => setSymptom(tag.label)} className="px-5 py-2 rounded-full border border-white/5 bg-[#111318] text-[#94A3B8] text-sm font-semibold hover:border-[#00E5FF]/50 hover:text-white transition-colors">
                            {tag.label}
                        </button>
                    ))}
                </div>
            </section>


            {/* 2. EMERGENCY RESOURCES (Merged from ER Tracker) */}
            <section className="max-w-4xl mx-auto px-4 pt-10" id="resources">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
                    <div>
                        <h2 className="text-[34px] font-extrabold font-heading text-white tracking-tight">{t('dash.er.title')}</h2>
                        <p className="text-[#64748B] text-[17px] font-medium tracking-wide">{t('dash.er.sub')}</p>
                    </div>

                    <div className="flex bg-[#111318] border border-white/5 p-1.5 rounded-[18px]">
                        <button
                            onClick={() => setFilter("ALL")}
                            className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all ${filter === "ALL" ? "bg-[#00E5FF]/10 text-primary border border-primary/20" : "text-muted-foreground hover:text-white"
                                }`}
                        >
                            {t('dash.er.filter.all')}
                        </button>
                        <button
                            onClick={() => setFilter("SERIOUS")}
                            className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all ${filter === "SERIOUS" ? "bg-[#00E5FF]/10 text-primary border border-primary/20" : "text-muted-foreground hover:text-white"
                                }`}
                        >
                            {t('dash.er.filter.serious')}
                        </button>
                    </div>
                </div>

                <div className="space-y-6">
                    {loading ? (
                        <div className="text-center py-20 text-muted-foreground animate-pulse">
                            Loading emergency resources...
                        </div>
                    ) : hospitals.length === 0 ? (
                        <div className="text-center py-20 text-muted-foreground">
                            No hospitals found.
                        </div>
                    ) : (
                        hospitals.map((hospital) => (
                            <div key={hospital.id} className="bg-card rounded-[28px] p-7 md:p-9 border border-white/[0.04] shadow-2xl relative transition-colors hover:border-primary/10">

                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                                    <div>
                                        <div className="flex items-center gap-4 mb-2">
                                            <h3 className="text-[26px] font-bold font-heading text-white">{hospital.name}</h3>
                                            <span className={`px-4 py-1.5 text-xs font-bold tracking-wider rounded-full border ${hospital.status === "dash.er.status.critical"
                                                ? "bg-[#032418] border-[#044D30] text-[#00E676]"
                                                : "bg-[#2A060C] border-[#5E0C1B] text-[#FF3366]"
                                                }`}>
                                                {t(hospital.status)}
                                            </span>
                                        </div>
                                        <p className="text-muted-foreground font-medium text-[15px]">{hospital.distance}</p>
                                    </div>

                                    <button className="flex items-center gap-2 bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 text-primary px-8 py-3.5 rounded-full border border-primary/20 font-bold transition-all w-full md:w-auto justify-center">
                                        <PhoneCall className="w-5 h-5" /> {t('dash.er.call')}
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                                    <div className="bg-[#161920] rounded-[20px] p-6 border border-white/[0.02]">
                                        <div className="flex items-center gap-3 text-muted-foreground font-semibold mb-4 text-base">
                                            <Wind className="w-6 h-6 text-primary" /> {t('dash.er.oxygen')}
                                        </div>
                                        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-base font-bold border ${hospital.oxygen > 30 ? "bg-[#032418] border-[#044D30] text-[#00E676]" :
                                            hospital.oxygen > 0 ? "bg-[#261E01] border-[#523F01] text-[#FFB020]" :
                                                "bg-[#2A060C] border-[#5E0C1B] text-[#FF3366]"
                                            }`}>
                                            {hospital.oxygen > 30 ? <CheckCircle2 className="w-5 h-5" /> : hospital.oxygen > 0 ? <AlertCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                                            {hospital.oxygen} {t('dash.er.validated')}
                                        </div>
                                    </div>

                                    <div className="bg-[#161920] rounded-[20px] p-6 border border-white/[0.02]">
                                        <div className="flex items-center gap-3 text-muted-foreground font-semibold mb-4 text-base">
                                            <Heart className="w-6 h-6 text-primary" /> {t('dash.er.vents')}
                                        </div>
                                        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-base font-bold border ${hospital.ventilators > 10 ? "bg-[#032418] border-[#044D30] text-[#00E676]" :
                                            hospital.ventilators > 0 ? "bg-[#261E01] border-[#523F01] text-[#FFB020]" :
                                                "bg-[#2A060C] border-[#5E0C1B] text-[#FF3366]"
                                            }`}>
                                            {hospital.ventilators > 10 ? <CheckCircle2 className="w-5 h-5" /> : hospital.ventilators > 0 ? <AlertCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                                            {hospital.ventilators} {t('dash.er.available')}
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <div className="flex items-center gap-2 text-muted-foreground font-medium mb-4 text-[15px]">
                                        <Droplet className="w-5 h-5 text-[#FF3366]" /> {t('dash.er.blood')}
                                    </div>
                                    <div className="flex flex-wrap gap-2.5">
                                        {Object.entries(hospital.bloodStatus).map(([blood, status_key]) => (
                                            <div key={blood} className={`w-[60px] py-2.5 flex items-center justify-center rounded-xl text-sm font-bold border transition-colors ${status_key === "success" ? "bg-[#032418] border-[#044D30] text-[#00E676]" :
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
            </section>

        </div>
    );
}
