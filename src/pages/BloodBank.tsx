import { useState, useEffect } from "react";
import { Droplet, Search, MapPin, CheckCircle2, XCircle } from "lucide-react";
import { supabase } from "../lib/supabase";

const BLoodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

interface BloodBankData {
    id: string;
    name: string;
    distance: string;
    open: boolean;
    inventory: Record<string, boolean>;
}

export default function BloodBank() {
    const [selectedType, setSelectedType] = useState("O+");
    const [zipcode, setZipcode] = useState("");
    const [results, setResults] = useState<BloodBankData[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBloodBanks = async () => {
            setLoading(true);
            try {
                const { data, error } = await supabase
                    .from('blood_inventory')
                    .select(`
                        blood_type,
                        units,
                        hospitals (
                            id,
                            name,
                            distance_from_user,
                            readiness_score
                        )
                    `)
                    .eq('blood_type', selectedType)
                    .gt('units', 0);

                if (error) throw error;

                const mapped: BloodBankData[] = (data as any[]).map((entry) => ({
                    id: entry.hospitals.id,
                    name: entry.hospitals.name,
                    distance: `${entry.hospitals.distance_from_user} km`,
                    open: entry.hospitals.readiness_score > 50,
                    inventory: { [entry.blood_type]: true }
                }));

                setResults(mapped);
            } catch (error) {
                console.error("Error fetching blood inventory:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBloodBanks();
    }, [selectedType]);

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <div className="text-center md:text-left space-y-4">
                <h1 className="text-3xl md:text-5xl font-extrabold font-heading inline-flex items-center gap-3">
                    Blood Inventory <Droplet className="text-destructive w-10 h-10" />
                </h1>
                <p className="text-muted-foreground text-lg">Locate life-saving blood types instantly across network hospitals and blood banks.</p>
            </div>

            <div className="glass-card p-6 md:p-8 rounded-3xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <label className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3 block">Select Required Blood Type</label>
                        <div className="grid grid-cols-4 gap-3">
                            {BLoodTypes.map((type) => (
                                <button
                                    key={type}
                                    onClick={() => setSelectedType(type)}
                                    className={`py-3 rounded-xl font-bold text-lg transition-all border ${selectedType === type
                                            ? "bg-destructive text-white border-destructive shadow-[0_0_15px_hsla(0,72%,51%,0.4)]"
                                            : "bg-secondary text-foreground hover:bg-secondary/80 border-border/50"
                                        }`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3 block">Location (Pincode / City)</label>
                        <div className="relative">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Enter current location..."
                                value={zipcode}
                                onChange={(e) => setZipcode(e.target.value)}
                                className="w-full bg-secondary border border-border/50 text-foreground rounded-xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-destructive font-medium"
                            />
                        </div>
                        <button className="w-full mt-4 bg-primary text-primary-foreground font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-primary/90 transition-all">
                            <Search className="w-5 h-5" /> Search Live Inventory
                        </button>
                    </div>
                </div>
            </div>

            <div className="space-y-4 pt-4">
                <h2 className="text-xl font-bold font-heading flex items-center gap-2">
                    {loading ? "Searching..." : `Available at ${results.length} locations`} 
                    <span className="text-sm font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full">{selectedType}</span>
                </h2>

                {loading ? (
                    <div className="text-center py-20 text-muted-foreground animate-pulse">
                        Scanning network inventory...
                    </div>
                ) : results.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {results.map((bank) => (
                            <div key={bank.id} className="bg-card border border-border hover:border-destructive/50 transition-colors rounded-2xl p-5 flex flex-col justify-between">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="font-bold text-lg">{bank.name}</h3>
                                        <p className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                                            <MapPin className="w-4 h-4" /> {bank.distance} from you
                                        </p>
                                    </div>
                                    {bank.open ? (
                                        <span className="bg-success/10 text-success text-xs font-bold px-2.5 py-1 rounded-md flex items-center gap-1">
                                            <CheckCircle2 className="w-3 h-3" /> OPEN
                                        </span>
                                    ) : (
                                        <span className="bg-destructive/10 text-destructive text-xs font-bold px-2.5 py-1 rounded-md flex items-center gap-1">
                                            <XCircle className="w-3 h-3" /> CLOSED
                                        </span>
                                    )}
                                </div>

                                <div className="flex gap-2">
                                    <button className="flex-1 bg-destructive hover:bg-destructive/90 text-white font-bold py-2 rounded-lg transition-colors">
                                        Reserve Units
                                    </button>
                                    <button className="flex-1 bg-secondary hover:bg-secondary/80 text-foreground font-semibold py-2 rounded-lg border border-border/50 transition-colors">
                                        Get Directions
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 glass-card rounded-2xl">
                        <XCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
                        <h3 className="text-xl font-bold mb-2">No active inventory found</h3>
                        <p className="text-muted-foreground">The selected blood type is not currently marked available in network hospitals nearby.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
