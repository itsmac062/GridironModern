
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

const WidgetCard = ({ 
  title, 
  icon: Icon, 
  color, 
  description, 
  stats, 
  index, 
  children,
  onSettingsChange
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = (e) => {
    e.stopPropagation();
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        whileHover={{ scale: 1.02, y: -5 }}
        onClick={handleOpen}
        className="glass-effect rounded-2xl p-6 cursor-pointer group relative overflow-hidden flex flex-col justify-between min-h-[220px]"
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
        
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div className={`p-3 rounded-xl bg-gradient-to-br ${color} shadow-lg`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
          </div>

          <h3 className="text-lg font-bold mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-400 group-hover:to-pink-400 transition-all">
            {title}
          </h3>
          
          <p className="text-slate-400 text-sm mb-4">{description}</p>
        </div>
        
        <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/10 mt-auto">
          <span className="text-xs text-slate-500 uppercase tracking-wider">Status</span>
          <span className={`font-bold bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
            {stats}
          </span>
        </div>
      </motion.div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <AnimatePresence>
          {isOpen && (
            <DialogContent 
              className="sm:max-w-[425px] bg-slate-900 border-slate-700"
              aria-describedby={`${String(title).toLowerCase().replace(/\s+/g, '-')}-dialog-description`}
            >
              <DialogHeader>
                <DialogTitle className="flex items-center">
                  <div className={`p-2 mr-3 rounded-lg bg-gradient-to-br ${color} shadow-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span>{title} Settings</span>
                </DialogTitle>
                <p id={`${String(title).toLowerCase().replace(/\s+/g, '-')}-dialog-description`} className="sr-only">
                  {`Settings dialog for ${title}`}
                </p>
              </DialogHeader>
              <div className="py-4">
                {children}
              </div>
              <div className="flex justify-end gap-2 pt-4 border-t border-slate-700">
                <Button variant="outline" onClick={handleClose}>
                  Close
                </Button>
                <Button 
                  onClick={() => {
                    if (onSettingsChange) onSettingsChange();
                    handleClose();
                  }}
                >
                  Save Changes
                </Button>
              </div>
            </DialogContent>
          )}
        </AnimatePresence>
      </Dialog>
    </>
  );
};

export default WidgetCard;
  