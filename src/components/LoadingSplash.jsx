import Lottie from 'lottie-react';
import animationData from '../assets/animations/lays-loader.json';

export default function LoadingSplash() {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-white dark:bg-gray-900">
      <div className="w-40 h-40">
        <Lottie animationData={animationData} loop autoplay />
      </div>
    </div>
  );
}