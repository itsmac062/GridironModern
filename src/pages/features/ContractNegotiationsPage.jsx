
    import React, { useState } from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, HeartHandshake, ChevronsRight } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { Slider } from '@/components/ui/slider';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from '@/components/ui/use-toast';

    const NegotiationPanel = ({ player }) => {
        const { toast } = useToast();
        const [offer, setOffer] = useState(player.initialOffer);
        const [years, setYears] = useState(player.initialYears);

        const handleOffer = () => {
            toast({
                title: `Offer sent to ${player.name}!`,
                description: `Offered ${years} years at $${offer.toFixed(1)}M/year. Waiting for response.`,
            });
        };

        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-effect rounded-2xl p-6"
            >
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-100">{player.name}</h2>
                        <p className="text-slate-400">{`${player.pos} | ${player.age} | ${player.ovr} OVR`}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-slate-400">Player Demand</p>
                        <p className="text-lg font-bold text-red-400">{`$${player.demand.toFixed(1)}M / ${player.demandYears} YRS`}</p>
                    </div>
                </div>

                <div className="my-8 space-y-6">
                    <div>
                        <div className="flex justify-between mb-2">
                            <label className="text-slate-300 font-semibold">Salary Offer (per year)</label>
                            <span className="font-bold text-purple-300">{`$${offer.toFixed(1)}M`}</span>
                        </div>
                        <Slider defaultValue={[offer]} max={35} step={0.5} onValueChange={(value) => setOffer(value[0])} />
                    </div>
                    <div>
                        <div className="flex justify-between mb-2">
                            <label className="text-slate-300 font-semibold">Contract Length</label>
                            <span className="font-bold text-purple-300">{`${years} Years`}</span>
                        </div>
                        <Slider defaultValue={[years]} max={5} min={1} step={1} onValueChange={(value) => setYears(value[0])} />
                    </div>
                </div>

                <div className="flex justify-end">
                    <Button onClick={handleOffer} className="bg-purple-600 hover:bg-purple-700 text-white font-bold">
                        <ChevronsRight className="w-4 h-4 mr-2" />
                        Submit Offer
                    </Button>
                </div>
            </motion.div>
        );
    };

    const ContractNegotiationsPage = () => {
        const navigate = useNavigate();
        const activeNegotiation = {
            name: 'Chris Jones',
            pos: 'DT',
            age: 30,
            ovr: 92,
            demand: 28.5,
            demandYears: 3,
            initialOffer: 25.0,
            initialYears: 3,
        };

        return (
            <>
                <Helmet>
                    <title>Contract Negotiations - NFL GM Simulator</title>
                    <meta name="description" content="Negotiate contracts with your key players." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Resigning Period
                        </Button>
                        <div className="flex items-center gap-4">
                            <HeartHandshake className="w-10 h-10 text-purple-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                Contract Negotiations
                            </h1>
                        </div>
                    </div>
                    <NegotiationPanel player={activeNegotiation} />
                </motion.div>
            </>
        );
    };

    export default ContractNegotiationsPage;
  