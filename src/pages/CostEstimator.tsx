import { useState, useEffect } from "react";
import { Calculator, MapPin, Building, AlertTriangle, AlertCircle, Star, Target, Info } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { supabase } from "../lib/supabase";

// NLP Simulation: Maps symptom text to standard base procedures
const parseProcedureBase = (query: string) => {
    const q = query.toLowerCase();
    if (q.includes("knee") || q.includes("joint")) return { name: "Knee Replacement", base: 100000, days: 3 };
    if (q.includes("chest") || q.includes("angio") || q.includes("heart")) return { name: "Angioplasty", base: 80000, days: 3 };
    if (q.includes("maternity") || q.includes("birth")) return { name: "Maternity (C-Section)", base: 35000, days: 4 };
    return { name: "General Medical Management", base: 25000, days: 2 };
};

export default function ComparativeCostEstimator() {
    const { t } = useLanguage();
    const [query, setQuery] = useState("");
    const [location, setLocation] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("Any");
    const [comorbidities, setComorbidities] = useState("");
    const [budget, setBudget] = useState("");
    const [results, setResults] = useState<any[]>([]);
    const [analyzed, setAnalyzed] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleCompare = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setAnalyzed(true);

        try {
            const proc = parseProcedureBase(query || "chest pain");
            const isHighRisk = parseInt(age || "0") > 60 || comorbidities.length > 0;
            const userBudget = parseInt(budget || "9999999");

            // Fetch real DB costs if available, else use NLP base
            const { data: costData } = await supabase
                .from('treatment_costs')
                .select('*')
                .ilike('treatment_name', `%${proc.name}%`)
                .limit(1)
                .single();

            const baseCost = costData ? costData.min_cost : proc.base;

            // Fetch all hospitals to compare
            const { data: hospitals } = await supabase
                .from('hospitals')
                .select('*');

            if (!hospitals) return;

            const mapped = hospitals.map(hosp => {
                // Dynamic multiplier based on readiness/tier simulation
                const multiplier = hosp.readiness_score > 90 ? 1.5 : hosp.readiness_score > 70 ? 1.2 : 0.6;
                
                const procCost = baseCost * multiplier;
                const room = 8000 * proc.days * multiplier;
                const diag = 5000 * multiplier;
                const pharma = 4000 * multiplier;
                const contingency = isHighRisk ? (procCost * 0.25) : 0;
                const total = procCost + room + diag + pharma + contingency;

                const confidenceScore = costData ? costData.confidence_score : 75;

                const clinicalNotes = [];
                if (isHighRisk && comorbidities) clinicalNotes.push(`${comorbidities} scales predictive ICU modeling.`);
                if (multiplier > 1.2) clinicalNotes.push("Premium facility modifier applied to surgical overhead.");

                return {
                    id: hosp.id,
                    name: hosp.name,
                    tier: multiplier > 1.2 ? "Premium" : "Standard",
                    distance: `${hosp.distance_from_user} km`,
                    rating: 4.5,
                    strengths: ["Network Hospital", "Verified Readiness"],
                    procedure: proc.name,
                    days: proc.days,
                    details: { procCost, room, diag, pharma, contingency },
                    total,
                    overBudget: total > userBudget,
                    confidenceScore,
                    clinicalNotes
                };
            }).sort((a, b) => b.confidenceScore - a.confidenceScore);

            setResults(mapped);
        } catch (error) {
            console.error("Estimation error:", error);
        } finally {
            setLoading(false);
        }
    };

    const formatINR = (val: number) => `₹ ${Math.round(val).toLocaleString('en-IN')}`;

    return (
        <div className="max-w-6xl mx-auto space-y-8 mt-4 mb-24 animate-in fade-in duration-700">

            <div>
                <h1 className="text-[34px] font-extrabold font-heading text-white tracking-tight">{t('est.title')}</h1>
                <p className="text-[#64748B] text-[17px] font-medium tracking-wide">{t('est.sub')}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Advanced Intake Form */}
                <div className="lg:col-span-4 bg-card rounded-[28px] p-6 border border-white/[0.04] shadow-2xl h-fit sticky top-24">
                    <h2 className="text-xl font-bold font-heading text-white mb-6 flex items-center gap-2">
                        <Calculator className="w-5 h-5 text-primary" /> {t('est.form.title')}
                    </h2>

                    <form onSubmit={handleCompare} className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1.5 block">{t('est.form.query')}</label>
                            <textarea
                                required
                                rows={2}
                                placeholder={t('est.form.query.placeholder')}
                                className="premium-input text-sm resize-none"
                                value={query} onChange={(e) => setQuery(e.target.value)}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1.5 block">{t('est.form.loc')}</label>
                                <input type="text" placeholder={t('est.form.loc.placeholder')} className="premium-input text-sm" value={location} onChange={(e) => setLocation(e.target.value)} />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1.5 block">{t('est.form.age')}</label>
                                <input type="number" placeholder="Years" className="premium-input text-sm" value={age} onChange={(e) => setAge(e.target.value)} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1.5 block">{t('est.form.gender')}</label>
                                <select className="premium-input text-sm" value={gender} onChange={(e) => setGender(e.target.value)}>
                                    <option>{t('est.form.gender.any')}</option><option>{t('est.form.gender.m')}</option><option>{t('est.form.gender.f')}</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1.5 block">{t('est.form.budget')}</label>
                                <input type="number" placeholder="Optional" className="premium-input text-sm" value={budget} onChange={(e) => setBudget(e.target.value)} />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1.5 block">{t('est.form.comorb')}</label>
                            <input type="text" placeholder={t('est.form.comorb.placeholder')} className="premium-input text-sm" value={comorbidities} onChange={(e) => setComorbidities(e.target.value)} />
                        </div>

                        <button type="submit" className="w-full mt-4 bg-[#00E5FF] hover:bg-[#00E5FF]/90 text-[#090A0C] font-extrabold text-[15px] py-4 rounded-2xl transition-all shadow-[0_0_15px_rgba(0,229,255,0.2)]">
                            {t('est.form.btn')}
                        </button>
                    </form>
                </div>

                {/* Results Area */}
                <div className="lg:col-span-8 space-y-6">
                    {loading ? (
                         <div className="h-full min-h-[400px] border border-dashed border-white/10 rounded-[28px] flex flex-col items-center justify-center text-center p-8 bg-[#0C0E12] animate-pulse">
                            <Calculator className="w-12 h-12 text-primary mb-4" />
                            <h3 className="text-lg font-bold text-white">Running AI Estimation...</h3>
                            <p className="text-sm text-[#64748B] mt-2 max-w-sm">Mapping patient intent to regional clinical pathways</p>
                        </div>
                    ) : !analyzed ? (
                        <div className="h-full min-h-[400px] border border-dashed border-white/10 rounded-[28px] flex flex-col items-center justify-center text-center p-8 bg-[#0C0E12]">
                            <Calculator className="w-12 h-12 text-muted-foreground opacity-20 mb-4" />
                            <h3 className="text-lg font-bold text-muted-foreground">{t('est.res.wait.title')}</h3>
                            <p className="text-sm text-[#64748B] mt-2 max-w-sm">{t('est.res.wait.sub')}</p>
                        </div>
                    ) : (
                        <>
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="text-xl font-bold text-white">{t('est.res.avg')}</h3>
                                <span className="text-sm font-semibold text-[#00E5FF] px-3 py-1 bg-[#00E5FF]/10 rounded-full border border-[#00E5FF]/20">
                                    {results[0]?.procedure}
                                </span>
                            </div>

                            {results.map((res) => (
                                <div key={res.id} className="bg-card rounded-[24px] overflow-hidden border border-white/[0.04] shadow-xl relative animate-in slide-in-from-bottom-4 duration-500">

                                    <div className="absolute top-6 right-6 text-right">
                                        <div className="text-[32px] font-black font-heading text-[#00E5FF] drop-shadow-[0_0_12px_rgba(0,229,255,0.3)] leading-none">{res.confidenceScore}%</div>
                                        <div className="text-[9px] font-bold tracking-[0.2em] text-muted-foreground mt-1">{t('est.card.conf')}</div>
                                    </div>

                                    {/* Hospital Header */}
                                    <div className="bg-[#13161C] p-6 border-b border-white/[0.02]">
                                        <div className="pr-20">
                                            <h4 className="text-xl font-bold text-white font-heading tracking-wide flex items-center gap-2">
                                                {res.name}
                                                {res.overBudget && <AlertCircle className="w-4 h-4 text-[#FF3366]" title="Exceeds Budget Constraint" />}
                                            </h4>
                                            <div className="flex items-center gap-4 text-xs font-semibold mt-2">
                                                <span className="flex items-center gap-1 text-[#FACC15]"><Star className="w-3.5 h-3.5 fill-[#FACC15]" /> {res.rating}</span>
                                                <span className="text-muted-foreground flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {res.distance}</span>
                                                <span className="text-primary flex items-center gap-1"><Building className="w-3.5 h-3.5" /> {res.tier}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 mt-3">
                                                <Target className="w-4 h-4 text-success" />
                                                <span className="text-xs font-bold text-muted-foreground">{t('est.card.str')}: <span className="text-white font-medium">{res.strengths.join(", ")}</span></span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Total Range */}
                                    <div className="p-5 flex justify-between items-center bg-[#0C0E12]">
                                        <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">{t('est.card.range')}</span>
                                        <div className={`text-[26px] font-black font-heading ${res.overBudget ? 'text-[#FF3366]' : 'text-white'}`}>
                                            {formatINR(res.total * 0.85)} <span className="text-muted-foreground font-normal mx-1">–</span> {formatINR(res.total * 1.15)}
                                        </div>
                                    </div>

                                    {/* Cost Breakdown Collapse Area */}
                                    <div className="px-5 pb-5 grid grid-cols-2 md:grid-cols-4 gap-3 bg-[#0C0E12]">
                                        <div className="bg-[#161920] p-3 rounded-xl border border-white/[0.02]">
                                            <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-1">{t('est.card.sur')}</div>
                                            <div className="text-white font-semibold">{formatINR(res.details.procCost * 0.85)} - {formatINR(res.details.procCost * 1.15)}</div>
                                        </div>
                                        <div className="bg-[#161920] p-3 rounded-xl border border-white/[0.02]">
                                            <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-1">{t('est.card.room')} ({res.days}N)</div>
                                            <div className="text-white font-semibold">{formatINR(res.details.room * 0.9)} - {formatINR(res.details.room * 1.1)}</div>
                                        </div>
                                        <div className="bg-[#161920] p-3 rounded-xl border border-white/[0.02]">
                                            <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-1">{t('est.card.diag')}</div>
                                            <div className="text-white font-semibold">{formatINR(res.details.diag + res.details.pharma)}</div>
                                        </div>
                                        <div className={`p-3 rounded-xl border ${res.details.contingency > 0 ? 'bg-[#FF3366]/10 border-[#FF3366]/20' : 'bg-success/10 border-success/20'}`}>
                                            <div className={`text-[11px] font-bold uppercase tracking-wider mb-1 flex items-center gap-1 ${res.details.contingency > 0 ? 'text-[#FF3366]' : 'text-success'}`}>
                                                <AlertTriangle className="w-3 h-3" /> {t('est.card.cont')}
                                            </div>
                                            <div className={`font-bold ${res.details.contingency > 0 ? 'text-[#FF3366]' : 'text-success'}`}>
                                                {res.details.contingency > 0 ? `Upto ${formatINR(res.details.contingency)}` : t('est.card.lowrisk')}
                                            </div>
                                        </div>
                                    </div>

                                    {res.clinicalNotes.length > 0 && (
                                        <div className="mx-5 mb-5 p-3 rounded-xl bg-primary/5 border border-primary/10 flex gap-3">
                                            <Info className="w-5 h-5 text-primary shrink-0" />
                                            <div className="text-sm text-foreground/80 font-medium">
                                                <span className="font-bold text-primary block mb-0.5">{t('est.card.notes')}</span>
                                                <ul className="list-disc pl-4 space-y-1">
                                                    {res.clinicalNotes.map((note: string, i: number) => (
                                                        <li key={i}>{note}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    )}

                                </div>
                            ))}
                        </>
                    )}

                </div>
            </div>
        </div>
    );
}
