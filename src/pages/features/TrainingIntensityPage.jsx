import React, { useState } from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, SlidersHorizontal, Shield, Plus, Minus, Activity } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { Slider } from '@/components/ui/slider';

    const TrainingIntensityPage = () => {
        const navigate = useNavigate();
        const [intensity, setIntensity] = useState(50);
        
        const getIntensityData = () => {
            if(intensity <= 33) return { label: 'Low', color: 'text-blue-400', bgColor: 'bg-blue-500', injuryRisk: 'Very Low', xpGain: 'Normal' };
            if(intensity <= 66) return { label: 'Medium', color: 'text-yellow-400', bgColor: 'bg-yellow-500', injuryRisk: 'Moderate', xpGain: 'Increased' };
            return { label: 'High', color: 'text-red-400', bgColor: 'bg-red-500', injuryRisk: 'High', xpGain: 'Maximised' };
        };

        const data = getIntensityData();

        return (
            <>
                <Helmet>
                    <title>Training Intensity - NFL GM Simulator</title>
                    <meta name="description" content="Balance player development with injury risk by adjusting training intensity." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Training Camp
                        </Button>
                        <div className="flex items-center gap-4">
                            <SlidersHorizontal className="w-10 h-10 text-yellow-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
                                Training Intensity
                            </h1>
                        </div>
                    </div>
                    
                    <div className="glass-effect rounded-2xl p-8">
                        <div className="text-center">
                            <p className="text-lg font-semibold text-slate-300">Current Intensity</p>
                            <p className={`text-7xl font-black ${data.color}`}>{data.label}</p>
                        </div>

                        <div className="my-8">
                            <Slider 
                                defaultValue={[intensity]} 
                                max={100} 
                                step={1} 
                                onValueChange={(value) => setIntensity(value[0])}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
                            <div className="bg-white/5 p-4 rounded-lg">
                                <h3 className="font-semibold text-slate-300 flex items-center justify-center gap-2"><Activity className="w-5 h-5 text-green-400" /> XP Gain</h3>
                                <p className="text-2xl font-bold text-green-400">{data.xpGain}</p>
                            </div>
                            <div className="bg-white/5 p-4 rounded-lg">
                                <h3 className="font-semibold text-slate-300 flex items-center justify-center gap-2"><Shield className="w-5 h-5 text-red-400" /> Injury Risk</h3>
                                <p className="text-2xl font-bold text-red-400">{data.injuryRisk}</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </>
        );
    };

    export default TrainingIntensityPage;