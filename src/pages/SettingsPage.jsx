import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import WidgetCard from '@/components/WidgetCard';
import { SlidersHorizontal, Palette, Layout, Volume2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const SettingsPage = () => {
    const { toast } = useToast();

    const handleWidgetClick = () => {
        toast({
            title: "🚧 Feature Coming Soon!",
            description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
        });
    };
    
    const widgets = [
        { title: 'Game Rules', icon: SlidersHorizontal, color: 'from-blue-500 to-cyan-500', description: 'Adjust league settings, rules, and difficulty.', stats: 'Customize' },
        { title: 'Theme & UI', icon: Palette, color: 'from-purple-500 to-pink-500', description: 'Change colors, layout, and visual preferences.', stats: 'Personalize' },
        { title: 'Layout Editor', icon: Layout, color: 'from-green-500 to-emerald-500', description: 'Drag-and-drop widgets to create your perfect view.', stats: 'Edit Layout' },
        { title: 'Accessibility', icon: Volume2, color: 'from-orange-500 to-red-500', description: 'Text scaling, narration, and colorblind modes.', stats: 'Adjust' },
    ];

    return (
        <>
            <Helmet>
                <title>Settings - NFL GM Simulator</title>
                <meta name="description" content="Customize your game experience, from rules to visual themes." />
            </Helmet>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                    Settings
                </h1>
                <p className="text-slate-400 max-w-2xl">Tailor the game to your liking. Adjust game rules, customize the look and feel, and set accessibility options to create your perfect GM experience.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {widgets.map((widget, index) => (
                        <WidgetCard key={widget.title} {...widget} index={index} onClick={handleWidgetClick} />
                    ))}
                </div>
            </motion.div>
        </>
    );
};

export default SettingsPage;