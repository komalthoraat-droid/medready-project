import { X, Printer } from "lucide-react";

interface ReportModalProps {
    onClose: () => void;
    breakdown: any;
    procName: string;
    age: number;
    tier: string;
}

export const ReportModal = ({ onClose, breakdown, procName, age, tier }: ReportModalProps) => {
    const handlePrint = () => {
        window.print();
    };

    const today = new Date().toLocaleDateString('en-GB', {
        day: 'numeric', month: 'short', year: 'numeric'
    });

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="bg-white text-black w-full max-w-4xl min-h-[800px] rounded-lg shadow-2xl relative my-8 print:my-0 print:shadow-none print:w-full print:max-w-none">

                {/* Modal Controls (Hidden in Print) */}
                <div className="absolute top-4 right-4 flex gap-2 print:hidden">
                    <button onClick={handlePrint} className="bg-primary text-white p-2 rounded-md flex items-center gap-2 hover:bg-primary/90 transition-colors">
                        <Printer className="w-4 h-4" /> Print
                    </button>
                    <button onClick={onClose} className="bg-destructive text-white p-2 rounded-md hover:bg-destructive/90 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* --- A4 Report Content --- */}
                <div className="p-10 font-sans">

                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold uppercase tracking-widest">{tier === 'Govt' ? 'STATE GENERAL HOSPITAL' : tier === 'Trust' ? 'COMMUNITY TRUST HOSPITAL' : 'APEX CORPORATE HOSPITAL'}</h1>
                        <p className="text-sm text-gray-500 mt-1">Official Estimation Report</p>
                    </div>

                    <div className="flex justify-between text-sm font-semibold mb-6">
                        <div>Estimate No: <span className="font-normal">EST-{Math.floor(Math.random() * 90000) + 10000}</span></div>
                        <div>Date: <span className="font-normal">{today}</span></div>
                    </div>

                    {/* Patient Details */}
                    <div className="space-y-4 text-sm mb-6 pb-6 border-b-2 border-black/80">
                        <div className="flex gap-4">
                            <div className="flex-1 border-b border-gray-400 flex">
                                <span className="font-bold mr-2">Name of Patient:</span>
                                <span className="italic flex-1">John Doe</span>
                            </div>
                            <div className="w-48 border-b border-gray-400 flex">
                                <span className="font-bold mr-2">Age/Sex:</span>
                                <span className="italic flex-1">{age} Y / M</span>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-1 border-b border-gray-400 flex">
                                <span className="font-bold mr-2">Address:</span>
                                <span className="italic flex-1">123 Healthway Avenue, City</span>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-1 border-b border-gray-400 flex">
                                <span className="font-bold mr-2">Name of Treating Doctor:</span>
                                <span className="italic flex-1">Dr. Sharma</span>
                            </div>
                            <div className="w-64 border-b border-gray-400 flex">
                                <span className="font-bold mr-2">Department:</span>
                                <span className="italic flex-1">Specialist</span>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-1 border-b border-gray-400 flex">
                                <span className="font-bold mr-2">Diagnosis/Procedure:</span>
                                <span className="italic flex-1">{procName}</span>
                            </div>
                        </div>
                    </div>

                    {/* Billing Table */}
                    <table className="w-full text-sm border-collapse border border-black table-fixed">
                        <thead>
                            <tr className="bg-[#8b2b2b] text-white">
                                <th className="border border-black p-2 w-16">Code</th>
                                <th className="border border-black p-2 text-left">Billing Heads</th>
                                <th className="border border-black p-2 w-24">Rate</th>
                                <th className="border border-black p-2 w-24">Quantity</th>
                                <th className="border border-black p-2 w-32">Amount (Rs)</th>
                            </tr>
                        </thead>
                        <tbody>

                            {/* Room Rent */}
                            <tr>
                                <td className="border border-black p-2 text-center">1</td>
                                <td className="border border-black p-2">Room Rent & Accommodation</td>
                                <td className="border border-black p-2 text-center">{Math.round(breakdown.roomStay / breakdown.days)}</td>
                                <td className="border border-black p-2 text-center">{breakdown.days}</td>
                                <td className="border border-black p-2 text-right">{Math.round(breakdown.roomStay)}</td>
                            </tr>
                            <tr className="bg-[#eebcbd] font-bold">
                                <td colSpan={4} className="border border-black p-2">Total Room Rent Services</td>
                                <td className="border border-black p-2 text-right">{Math.round(breakdown.roomStay)}</td>
                            </tr>

                            {/* Professional Fees */}
                            <tr>
                                <td className="border border-black p-2 text-center">1</td>
                                <td className="border border-black p-2">Surgeon Charges</td>
                                <td className="border border-black p-2 text-center">-</td>
                                <td className="border border-black p-2 text-center">1</td>
                                <td className="border border-black p-2 text-right">{Math.round(breakdown.procedureCost * 0.7)}</td>
                            </tr>
                            <tr>
                                <td className="border border-black p-2 text-center">2</td>
                                <td className="border border-black p-2">Anesthetist Charges</td>
                                <td className="border border-black p-2 text-center">-</td>
                                <td className="border border-black p-2 text-center">1</td>
                                <td className="border border-black p-2 text-right">{Math.round(breakdown.procedureCost * 0.3)}</td>
                            </tr>
                            <tr className="bg-[#eebcbd] font-bold">
                                <td colSpan={4} className="border border-black p-2">Total Professional Fee</td>
                                <td className="border border-black p-2 text-right">{Math.round(breakdown.procedureCost)}</td>
                            </tr>

                            {/* Hospital Services */}
                            <tr>
                                <td className="border border-black p-2 text-center">1</td>
                                <td className="border border-black p-2">Pre/Post Diagnostics & Tests</td>
                                <td className="border border-black p-2 text-center">-</td>
                                <td className="border border-black p-2 text-center">-</td>
                                <td className="border border-black p-2 text-right">{Math.round(breakdown.diagnostics)}</td>
                            </tr>
                            <tr>
                                <td className="border border-black p-2 text-center">2</td>
                                <td className="border border-black p-2">Pharmacy, Medicines & Consumables</td>
                                <td className="border border-black p-2 text-center">-</td>
                                <td className="border border-black p-2 text-center">-</td>
                                <td className="border border-black p-2 text-right">{Math.round(breakdown.medicines)}</td>
                            </tr>
                            <tr>
                                <td className="border border-black p-2 text-center">3</td>
                                <td className="border border-black p-2">High-Risk Contingency Buffer</td>
                                <td className="border border-black p-2 text-center">-</td>
                                <td className="border border-black p-2 text-center">-</td>
                                <td className="border border-black p-2 text-right">{Math.round(breakdown.contingency)}</td>
                            </tr>
                            <tr className="bg-[#eebcbd] font-bold">
                                <td colSpan={4} className="border border-black p-2">Total Ancillary Services</td>
                                <td className="border border-black p-2 text-right">{Math.round(breakdown.diagnostics + breakdown.medicines + breakdown.contingency)}</td>
                            </tr>

                            {/* Grand Total */}
                            <tr>
                                <td colSpan={5} className="p-1"></td>
                            </tr>
                            <tr className="bg-black text-white font-black text-lg">
                                <td colSpan={4} className="border border-black p-3 text-right uppercase">Estimated Grand Total</td>
                                <td className="border border-black p-3 text-right">Rs. {Math.round(breakdown.total).toLocaleString('en-IN')}</td>
                            </tr>
                        </tbody>
                    </table>

                    <div className="mt-12 pt-8 border-t border-black/30 flex justify-between">
                        <div className="text-center">
                            <div className="w-48 border-b-2 border-black mb-1"></div>
                            <span className="text-xs font-bold uppercase">Patient Signature</span>
                        </div>
                        <div className="text-center">
                            <div className="w-48 border-b-2 border-black mb-1"></div>
                            <span className="text-xs font-bold uppercase">Authorized Signatory</span>
                        </div>
                    </div>

                    <div className="mt-8 text-xs text-center text-gray-500 print:block">
                        ** This is a simulated estimate generated by MedReady AI for decision support. Actual hospital billing may vary based on exact clinical complexities.
                    </div>

                </div>
            </div>

            <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .fixed, .fixed * {
            visibility: visible;
          }
          .fixed {
            position: absolute;
            left: 0;
            top: 0;
            background: white !important;
            padding: 0 !important;
            margin: 0 !important;
          }
        }
      `}</style>
        </div>
    );
};
