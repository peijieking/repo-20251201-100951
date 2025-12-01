
import Scene3D from './components/Scene3D';
import ControlPanel from './components/ControlPanel';
import ViewControl from './components/ViewControl';
import AnnotationPanel from './components/AnnotationPanel';
import { useAnimationStore } from './store/animationStore';
import React from 'react';

function App() {
  const { currentTime, duration } = useAnimationStore();
  const [currentView, setCurrentView] = React.useState('default');

  const handleViewChange = (view: string) => {
    setCurrentView(view);
  };

  return (
    <div className="w-screen h-screen overflow-hidden bg-slate-900">
      {/* 标题 */}
      <div className="absolute top-0 left-0 right-0 z-10 p-6">
        <h1 className="text-3xl font-bold text-white text-center drop-shadow-lg">
          火箭发射与空间站对接模拟
        </h1>
      </div>

      {/* 3D场景 */}
      <div className="w-full h-full">
        <Scene3D currentView={currentView} />
      </div>

      {/* 控制面板 */}
      <div className="absolute bottom-6 left-6 right-6 z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* 左侧：控制按钮 */}
          <div className="md:col-span-1">
            <ControlPanel />
          </div>

          {/* 中间：视角控制 */}
          <div className="md:col-span-1">
            <ViewControl onViewChange={handleViewChange} />
          </div>

          {/* 右侧：注释面板 */}
          <div className="md:col-span-1">
            <AnnotationPanel currentTime={currentTime} duration={duration} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
