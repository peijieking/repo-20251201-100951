import React from 'react';
import { Lightbulb } from 'lucide-react';

interface AnnotationPanelProps {
  currentTime: number;
  duration: number;
}

const AnnotationPanel: React.FC<AnnotationPanelProps> = ({ currentTime, duration }) => {
  const progress = currentTime / duration;
  let annotation = {
    title: '准备阶段',
    content: '火箭准备发射，所有系统进行最后的检查。',
  };

  if (progress >= 0 && progress < 0.3) {
    annotation = {
      title: '发射阶段',
      content: '火箭发动机点火，产生巨大的推力，克服地球引力升空。根据牛顿第三定律，燃料燃烧产生的高温高压气体向后喷出，给火箭一个向前的反作用力。',
    };
  } else if (progress >= 0.3 && progress < 0.7) {
    annotation = {
      title: '轨道转移阶段',
      content: '火箭进入地球轨道，调整姿态和速度，准备与空间站对接。此时火箭处于失重状态，需要精确的推进器控制来调整轨道。',
    };
  } else if (progress >= 0.7 && progress < 1) {
    annotation = {
      title: '对接阶段',
      content: '火箭与空间站进行精确对接。需要非常精确的位置和速度控制，确保两个航天器安全连接。',
    };
  } else if (progress >= 1) {
    annotation = {
      title: '对接完成',
      content: '火箭成功与空间站对接，任务完成。航天员可以通过对接通道进入空间站。',
    };
  }

  return (
    <div className="bg-slate-800/80 backdrop-blur-sm rounded-lg p-4 shadow-2xl">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb size={24} className="text-primary" />
        <h2 className="text-xl font-semibold text-white">物理原理说明</h2>
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-medium text-primary">{annotation.title}</h3>
        <p className="text-slate-300 leading-relaxed">{annotation.content}</p>
      </div>
    </div>
  );
};

export default AnnotationPanel;
