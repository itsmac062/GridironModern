
    import React, { useState } from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, ChevronsRight, Shield, Star, Zap, HeartHandshake as Handshake, FileText, Scale } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { Slider } from '@/components/ui/slider';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from '@/components/ui/use-toast';
    import { Switch } from '@/components/ui/switch';
    import { Label } from '@/components/ui/label';

    const ClauseToggle = ({ icon: Icon, label, checked, onCheckedChange }) => (
        <div className="flex items-center justify-between bg-white/5 p-3 rounded-lg">
            <div className="flex items-center gap-3">
                <Icon className="w-5 h-5 text-purple-300" />
                <Label htmlFor={`clause-${label}`} className="font-semibold text-slate-200">{label}</Label>
            </div>
            <Switch id={`clause-${label}`} checked={checked} onCheckedChange={onCheckedChange} />
        </div>
    );

    const NegotiationTreePage = () => {
        const navigate = useNavigate();
        const { toast } = useToast();
        const [offer, setOffer] = useState(22.0);
        const [years, setYears] = useState(4);
        const [guaranteed, setGuaranteed] = useState(60);
        const [clauses, setClauses] = useState({ noTrade: false, tagOptOut: false });

        const handleOffer = () => {
            toast({
                title: "Offer Submitted!",
                description: "The agent will review your offer and respond within 24 hours.",
            });
        };

        return (
            <>
                <Helmet>
                    <title>Contract Negotiation - NFL GM Simulator</title>
                    <meta name="description" content="Negotiate a complex contract with a top free agent." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pb-12">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back
                        </Button>
                        <div className="flex items-center gap-4">
                            <Handshake className="w-10 h-10 text-purple-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                Negotiation: Danielle Hunter
                            </h1>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 space-y-6">
                            <div className="glass-effect rounded-2xl p-6">
                                <h2 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2"><FileText/> Core Terms</h2>
                                <div className="space-y-6">
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <label className="text-slate-300 font-semibold">Avg. Salary (APY)</label>
                                            <span className="font-bold text-purple-300">{`$${offer.toFixed(1)}M`}</span>
                                        </div>
                                        <Slider defaultValue={[offer]} max={35} min={15} step={0.5} onValueChange={(v) => setOffer(v[0])} />
                                    </div>
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <label className="text-slate-300 font-semibold">Contract Length</label>
                                            <span className="font-bold text-purple-300">{`${years} Years`}</span>
                                        </div>
                                        <Slider defaultValue={[years]} max={5} min={1} step={1} onValueChange={(v) => setYears(v[0])} />
                                    </div>
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <label className="text-slate-300 font-semibold">Guaranteed %</label>
                                            <span className="font-bold text-purple-300">{`${guaranteed}%`}</span>
                                        </div>
                                        <Slider defaultValue={[guaranteed]} max={100} min={20} step={5} onValueChange={(v) => setGuaranteed(v[0])} />
                                    </div>
                                </div>
                            </div>
                             <div className="glass-effect rounded-2xl p-6">
                                <h2 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2"><Zap/> Dynamic Clauses</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <ClauseToggle icon={Shield} label="No-Trade Clause" checked={clauses.noTrade} onCheckedChange={(c) => setClauses({...clauses, noTrade: c})} />
                                    <ClauseToggle icon={Star} label="Franchise Tag Opt-Out" checked={clauses.tagOptOut} onCheckedChange={(c) => setClauses({...clauses, tagOptOut: c})} />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="glass-effect rounded-2xl p-6">
                                <h2 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2"><Scale/> Agent & Player Intel</h2>
                                <div className="space-y-3 text-sm">
                                    <p><span className="font-semibold text-slate-300">Agent:</span> Drew Rosenhaus (Aggressive)</p>
                                    <p><span className="font-semibold text-slate-300">Player Priority:</span> Max Money</p>
                                    <p><span className="font-semibold text-slate-300">Team Culture Fit:</span> <span className="text-green-400">85% (Excellent)</span></p>
                                </div>
                            </div>
                            <div className="glass-effect rounded-2xl p-6">
                                <h2 className="text-xl font-bold text-slate-100 mb-4">Cap Impact</h2>
                                <div className="space-y-2 text-sm">
                                    <p className="flex justify-between"><span>2025 Cap Hit:</span> <span className="font-mono text-red-400">$22.0M</span></p>
                                    <p className="flex justify-between"><span>Cap Space After:</span> <span className="font-mono text-green-400">$23.2M</span></p>
                                </div>
                            </div>
                             <Button onClick={handleOffer} size="lg" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold">
                                <ChevronsRight className="w-5 h-5 mr-2" />
                                Submit Offer
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </>
        );
    };

    export default NegotiationTreePage;
  