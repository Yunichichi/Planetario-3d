
'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';

const Planetario3D = dynamic(() => import('@/components/planetario-3d'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen bg-black flex items-center justify-center">
      <div className="text-white text-center">
        <div className="animate-spin w-16 h-16 border-4 border-white border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-xl">Cargando Planetario 3D...</p>
        <p className="text-sm text-gray-400 mt-2">Preparando el sistema solar</p>
      </div>
    </div>
  )
});

export default function Home() {
  return (
    <div className="w-full h-screen">
      <Suspense fallback={
        <div className="w-full h-screen bg-black flex items-center justify-center">
          <div className="text-white text-center">
            <div className="animate-spin w-16 h-16 border-4 border-white border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-xl">Cargando Planetario 3D...</p>
          </div>
        </div>
      }>
        <Planetario3D />
      </Suspense>
    </div>
  );
}
