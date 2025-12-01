import React, { useState } from 'react';
import { Camera, Eye, Globe } from 'lucide-react';

interface ViewControlProps {
  onViewChange: (view: string) => void;
}

const ViewControl: React.FC<ViewControlProps> = ({ onViewChange }) => {
  const [selectedView, setSelectedView] = useState('default');

  const views = [
    { id: 'default', name: '默认视角', icon: <Camera size={20} /> },
    { id: 'side', name: '侧面视角', icon: <Eye size={20} /> },
    { id: 'top', name: '顶部视角', icon: <Globe size={20} /> },
  ];

  const handleViewSelect = (viewId: string) => {
    setSelectedView(viewId);
    onViewChange(viewId);
  };

  return (
    <div className="bg-slate-800/80 backdrop-blur-sm rounded-lg p-4 shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-white">视角控制</h2>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {views.map((view) => (
          <button
            key={view.id}
            onClick={() => handleViewSelect(view.id)}
            className={`py-3 px-4 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 flex flex-col items-center gap-2 ${
              selectedView === view.id
                ? 'bg-primary text-white'
                : 'bg-slate-700 hover:bg-slate-600 text-white'
            }`}
          >
            {view.icon}
            <span className="text-xs font-medium">{view.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ViewControl;
