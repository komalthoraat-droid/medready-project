import { useState } from "react";
import { MessageSquare, X, Bot, User, Send } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function AIHealthNavigator() {
    const [open, setOpen] = useState(false);
    const { t, lang } = useLanguage();
    const [messages, setMessages] = useState<{ role: 'ai' | 'user', text: string }[]>([
        { role: 'ai', text: t("bot.greeting") }
    ]);
    const [input, setInput] = useState("");

    const [isTyping, setIsTyping] = useState(false);

    const handleSend = async () => {
        if (!input.trim()) return;
        const userMsg = input;
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setInput("");
        setIsTyping(true);

        try {
            // Get current user for personalization
            const { data: { user } } = await supabase.auth.getUser();
            const userName = user?.user_metadata?.full_name || "there";

            // Fetch the most ready hospital
            const { data: hospData, error } = await supabase
                .from('hospitals')
                .select(`
                    name, 
                    readiness_score,
                    hospital_resources(resource_type, available)
                `)
                .order('readiness_score', { ascending: false })
                .limit(1)
                .single();

            if (error) throw error;

            const topHosp = hospData;
            const icuCount = topHosp.hospital_resources?.find((r: any) => r.resource_type === 'icu' || r.resource_type === 'beds')?.available || 0;
            const oxygenCount = topHosp.hospital_resources?.find((r: any) => r.resource_type === 'oxygen')?.available || 0;

            let responseText = "";
            
            if (lang === 'hi') {
                responseText = `नमस्ते ${userName}, मैं आपकी सहायता कर रहा हूँ। वर्तमान में ${topHosp.name} सबसे अधिक तैयार है (${topHosp.readiness_score}% स्कोर)। वहाँ ${icuCount} आईसीयू बेड और ${oxygenCount} ऑक्सीजन सिलेंडर उपलब्ध हैं। क्या आप वहां जाने के लिए एम्बुलेंस चाहते हैं?`;
            } else if (lang === 'mr') {
                responseText = `नमस्कार ${userName}, मी तुम्हाला मदत करत आहे. सध्या ${topHosp.name} सर्वात जास्त तयार आहे (${topHosp.readiness_score}% स्कोर). तिथे ${icuCount} आयसीयू बेड आणि ${oxygenCount} ऑक्सिजन उपलब्ध आहेत. तुम्हाला तिथे जाण्यासाठी रुग्णवाहिका हवी आहे का?`;
            } else {
                responseText = `Hello ${userName}, I'm specialized in emergency triage. Right now, ${topHosp.name} is showing the highest readiness (${topHosp.readiness_score}%). They have ${icuCount} critical beds and ${oxygenCount} oxygen units available. Would you like me to share their emergency contact?`;
            }

            setTimeout(() => {
                setMessages(prev => [...prev, { role: 'ai', text: responseText }]);
                setIsTyping(false);
            }, 1000);

        } catch (error) {
            console.error("AI Error:", error);
            setMessages(prev => [...prev, { role: 'ai', text: "I'm having trouble connecting to our live network. Please check the dashboard for the latest updates." }]);
            setIsTyping(false);
        }
    };

    return (
        <>
            {/* Floating Action Button */}
            <button
                onClick={() => setOpen(true)}
                className="fixed bottom-8 right-8 w-[60px] h-[60px] bg-[#00E5FF] shadow-[0_0_40px_rgba(0,229,255,0.4)] rounded-full text-black flex items-center justify-center hover:scale-105 transition-all z-50 group hover:shadow-[0_0_60px_rgba(0,229,255,0.6)]"
            >
                <MessageSquare className="w-7 h-7" strokeWidth={2.5} />
            </button>

            {/* Chat Window */}
            {open && (
                <div className="fixed bottom-24 right-6 w-[350px] max-w-[90vw] bg-card border border-border/50 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] z-50 overflow-hidden flex flex-col h-[500px] animate-slide-up">
                    {/* Header */}
                    <div className="bg-primary/10 border-b border-primary/20 p-4 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <Bot className="w-6 h-6 text-primary" />
                            <span className="font-bold font-heading text-lg">MedReady Navigator</span>
                        </div>
                        <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Chat Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((msg, i) => (
                            <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'ai' ? 'bg-primary/20 text-primary' : 'bg-secondary text-foreground'}`}>
                                    {msg.role === 'ai' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                                </div>
                                <div className={`p-3 rounded-2xl max-w-[75%] ${msg.role === 'ai' ? 'bg-secondary/50 text-foreground rounded-tl-sm' : 'bg-primary text-primary-foreground rounded-tr-sm'}`}>
                                    <p className="text-sm leading-relaxed">{msg.text}</p>
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex gap-3">
                                <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                                    <Bot className="w-4 h-4" />
                                </div>
                                <div className="bg-secondary/50 p-3 rounded-2xl flex gap-1 items-center">
                                    <span className="w-1 h-1 bg-primary/50 rounded-full animate-bounce" />
                                    <span className="w-1 h-1 bg-primary/50 rounded-full animate-bounce [animation-delay:0.2s]" />
                                    <span className="w-1 h-1 bg-primary/50 rounded-full animate-bounce [animation-delay:0.4s]" />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input Area */}
                    <div className="p-4 border-t border-border/50 bg-background/50 flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Ask about symptoms or beds..."
                            className="flex-1 bg-secondary text-foreground rounded-lg px-4 py-2 outline-none focus:ring-1 focus:ring-primary border border-border/50 text-sm"
                        />
                        <button onClick={handleSend} className="bg-primary hover:bg-primary/90 text-primary-foreground p-2 rounded-lg flex items-center justify-center transition-colors">
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
