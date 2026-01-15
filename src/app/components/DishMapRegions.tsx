import React from 'react';
import { Lock, Sparkles, Utensils, MapPin, ChevronRight } from 'lucide-react';

interface DishMapRegionsProps {
    logCount: number;
    mapStats: {
        totalLogs: number;
        newPlacesVisited: number;
        specialMoodsRecorded: number;
    };
    ui: any;
    onTasteProfileClick: () => void;
}

export const DishMapRegions: React.FC<DishMapRegionsProps> = ({
    logCount,
    mapStats,
    ui,
    onTasteProfileClick
}) => {
    return (
        <div className="space-y-3">
            {/* A) Taste Profile - Unlocked */}
            <div 
                onClick={onTasteProfileClick}
                className="px-4 py-4 bg-gradient-to-br from-white to-[#FFF0E5] rounded-xl border-2 border-[#D96D49] shadow-md hover:shadow-lg transition-all cursor-pointer active:scale-[0.98]"
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#D96D49] rounded-full flex items-center justify-center">
                            <Sparkles size={18} className="text-white" fill="currentColor" />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-[#5D4037]">
                                {ui?.tasteProfile}
                            </h3>
                            <p className="text-[10px] text-[#8D6E63]">
                                {ui?.tasteProfileDesc}
                            </p>
                        </div>
                    </div>
                    <ChevronRight size={20} className="text-[#D96D49]" />
                </div>
            </div>
            
            {/* B) Habits - Locked/Unlocked */}
            <div 
                className={`px-4 py-4 rounded-xl border-2 transition-all relative overflow-hidden
                    bg-gradient-to-br from-[#FDF6F0] to-[#F5E6D3] border-[#E6D0C3] opacity-60`}
            >
                <div className="absolute top-3 right-3 text-[#8D6E63] opacity-50">
                    <Lock size={16} />
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm bg-[#A1887F]`}>
                            <Utensils size={18} className="text-white" />
                        </div>
                        <div>
                            <h3 className={`text-sm font-bold text-[#8D6E63]`}>
                                {ui?.habits}
                            </h3>
                            <p className="text-[10px] text-[#8D6E63]">
                                {ui?.records === '条记录' ? '探索以解锁' : 'Explore to unlock'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* C) Exploration - Locked/Unlocked */}
            <div 
                className={`px-4 py-4 rounded-xl border-2 transition-all relative overflow-hidden
                    ${mapStats.newPlacesVisited >= 5 
                        ? 'bg-gradient-to-br from-white to-[#E1F5FE] border-[#42A5F5] shadow-md hover:shadow-lg cursor-pointer active:scale-[0.98]' 
                        : 'bg-gradient-to-br from-[#FDF6F0] to-[#F5E6D3] border-[#E6D0C3] opacity-60'}`}
            >
                {mapStats.newPlacesVisited < 5 && (
                    <div className="absolute top-3 right-3 text-[#8D6E63] opacity-50">
                        <Lock size={16} />
                    </div>
                )}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm
                            ${mapStats.newPlacesVisited >= 5 ? 'bg-[#42A5F5]' : 'bg-[#A1887F]'}`}>
                            <MapPin size={18} className="text-white" />
                        </div>
                        <div>
                            <h3 className={`text-sm font-bold ${mapStats.newPlacesVisited >= 5 ? 'text-[#5D4037]' : 'text-[#8D6E63]'}`}>
                                {ui?.exploration}
                            </h3>
                            <p className="text-[10px] text-[#8D6E63]">
                                {mapStats.newPlacesVisited >= 5 
                                    ? ui?.explorationDesc
                                    : (ui?.records === '条记录' ? '探索以解锁' : 'Explore to unlock')}
                            </p>
                        </div>
                    </div>
                    {mapStats.newPlacesVisited >= 5 && (
                        <ChevronRight size={20} className="text-[#42A5F5]" />
                    )}
                </div>
            </div>
            
            {/* D) Mood - Locked/Unlocked */}
            <div 
                className={`px-4 py-4 rounded-xl border-2 transition-all relative overflow-hidden
                    ${mapStats.specialMoodsRecorded >= 3 
                        ? 'bg-gradient-to-br from-white to-[#FCE4EC] border-[#EC407A] shadow-md hover:shadow-lg cursor-pointer active:scale-[0.98]' 
                        : 'bg-gradient-to-br from-[#FDF6F0] to-[#F5E6D3] border-[#E6D0C3] opacity-60'}`}
            >
                {mapStats.specialMoodsRecorded < 3 && (
                    <div className="absolute top-3 right-3 text-[#8D6E63] opacity-50">
                        <Lock size={16} />
                    </div>
                )}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm
                            ${mapStats.specialMoodsRecorded >= 3 ? 'bg-[#EC407A]' : 'bg-[#A1887F]'}`}>
                            <span className="text-lg">{mapStats.specialMoodsRecorded >= 3 ? '💝' : '🔒'}</span>
                        </div>
                        <div>
                            <h3 className={`text-sm font-bold ${mapStats.specialMoodsRecorded >= 3 ? 'text-[#5D4037]' : 'text-[#8D6E63]'}`}>
                                {ui?.mood}
                            </h3>
                            <p className="text-[10px] text-[#8D6E63]">
                                {mapStats.specialMoodsRecorded >= 3 
                                    ? ui?.moodDesc
                                    : (ui?.records === '条记录' ? '探索以解锁' : 'Explore to unlock')}
                            </p>
                        </div>
                    </div>
                    {mapStats.specialMoodsRecorded >= 3 && (
                        <ChevronRight size={20} className="text-[#EC407A]" />
                    )}
                </div>
            </div>
        </div>
    );
};