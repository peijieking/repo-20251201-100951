import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useAnimationStore } from '../store/animationStore';

interface Scene3DProps {
  currentView: string;
}

const Scene3D: React.FC<Scene3DProps> = ({ currentView }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const rocketRef = useRef<THREE.Group | null>(null);
  const stationRef = useRef<THREE.Mesh | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  const { isPlaying, currentTime, duration } = useAnimationStore();

  // 初始化场景
  useEffect(() => {
    if (!containerRef.current) return;

    // 创建场景
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a);
    sceneRef.current = scene;

    // 创建相机
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 50;
    camera.position.y = 10;
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // 创建渲染器
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 添加灯光
    const ambientLight = new THREE.AmbientLight(0x404040, 1);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(10, 10, 10);
    scene.add(directionalLight);

    // 创建地球
    const earthGeometry = new THREE.SphereGeometry(10, 32, 32);
    const earthMaterial = new THREE.MeshPhongMaterial({ color: 0x4a9eff });
    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    scene.add(earth);

    // 创建空间站
    const stationGeometry = new THREE.TorusGeometry(5, 0.5, 16, 100);
    const stationMaterial = new THREE.MeshPhongMaterial({ color: 0x888888 });
    const station = new THREE.Mesh(stationGeometry, stationMaterial);
    station.position.y = 20;
    station.position.x = 15;
    station.rotation.x = Math.PI / 2;
    scene.add(station);
    stationRef.current = station;

    // 创建火箭
    const rocketGroup = new THREE.Group();

    // 火箭主体
    const bodyGeometry = new THREE.CylinderGeometry(0.5, 0.8, 6, 16);
    const bodyMaterial = new THREE.MeshPhongMaterial({ color: 0xff4444 });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 3;
    rocketGroup.add(body);

    // 火箭头部
    const noseGeometry = new THREE.ConeGeometry(0.8, 2, 16);
    const noseMaterial = new THREE.MeshPhongMaterial({ color: 0xff6666 });
    const nose = new THREE.Mesh(noseGeometry, noseMaterial);
    nose.position.y = 6;
    rocketGroup.add(nose);

    // 火箭尾翼
    const finGeometry = new THREE.BoxGeometry(2, 0.3, 1);
    const finMaterial = new THREE.MeshPhongMaterial({ color: 0xff4444 });
    for (let i = 0; i < 4; i++) {
      const fin = new THREE.Mesh(finGeometry, finMaterial);
      fin.position.y = 1.5;
      fin.rotation.z = (i * Math.PI) / 2;
      rocketGroup.add(fin);
    }

    rocketGroup.position.y = -10;
    scene.add(rocketGroup);
    rocketRef.current = rocketGroup;

    // 窗口大小调整
    const handleResize = () => {
      if (!containerRef.current || !camera || !renderer) return;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // 渲染循环
    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate);

      // 空间站旋转
      if (station) {
        station.rotation.z += 0.01;
      }

      // 火箭动画
      if (rocketGroup && isPlaying && startTimeRef.current) {
        const elapsed = Date.now() - startTimeRef.current;
        const currentTime = Math.min(elapsed, duration);
        const progress = currentTime / duration;

        // 更新store中的currentTime
        useAnimationStore.getState().setTime(currentTime);

        // 发射阶段
        if (progress < 0.3) {
          const liftProgress = progress / 0.3;
          rocketGroup.position.y = -10 + liftProgress * 30;
          rocketGroup.rotation.z = 0;
        }
        // 轨道转移阶段
        else if (progress < 0.7) {
          const orbitProgress = (progress - 0.3) / 0.4;
          rocketGroup.position.y = 20;
          rocketGroup.position.x = orbitProgress * 15;
          rocketGroup.rotation.z = -orbitProgress * Math.PI / 2;
        }
        // 对接阶段
        else {
          const dockProgress = (progress - 0.7) / 0.3;
          rocketGroup.position.x = 15 + (1 - dockProgress) * 5;
          rocketGroup.rotation.z = -Math.PI / 2;
        }

        // 动画结束时自动暂停
        if (currentTime >= duration) {
          useAnimationStore.getState().pause();
        }
      }

      renderer.render(scene, camera);
    };
    animate();

    // 清理
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      renderer.dispose();
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  // 控制动画播放
  useEffect(() => {
    if (isPlaying) {
      startTimeRef.current = Date.now() - currentTime;
    }
  }, [isPlaying, currentTime]);

  // 重置动画
  useEffect(() => {
    if (rocketRef.current && currentTime === 0) {
      rocketRef.current.position.y = -10;
      rocketRef.current.position.x = 0;
      rocketRef.current.rotation.z = 0;
    }
  }, [currentTime]);

  // 视角切换
  useEffect(() => {
    if (!cameraRef.current) return;

    const camera = cameraRef.current;

    switch (currentView) {
      case 'default':
        camera.position.set(0, 10, 50);
        break;
      case 'side':
        camera.position.set(50, 10, 0);
        break;
      case 'top':
        camera.position.set(0, 50, 0);
        break;
      default:
        camera.position.set(0, 10, 50);
    }

    camera.lookAt(0, 0, 0);
  }, [currentView]);

  return <div ref={containerRef} className="w-full h-full" />;
};

export default Scene3D;
