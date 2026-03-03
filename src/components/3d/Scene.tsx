import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import { VitaCharacter } from './VitaCharacter';
import { Room } from './Room';
import { useAppStore } from '../../store/useAppStore';

export function Scene() {
  const { vita } = useAppStore();
  const hour = new Date().getHours();

  return (
    <div className="w-full h-full bg-slate-950 rounded-2xl overflow-hidden border border-white/5 shadow-2xl relative">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[6, 4, 6]} fov={40} />
        <OrbitControls 
          enablePan={false} 
          minPolarAngle={Math.PI / 4} 
          maxPolarAngle={Math.PI / 2.1}
          minDistance={5}
          maxDistance={12}
        />
        
        <Room 
          level={vita?.level || 1} 
          timeOfDay={hour} 
          items={vita?.appearance_data.items || []} 
        />
        <VitaCharacter 
          happiness={vita?.happiness || 50} 
          level={vita?.level || 1} 
          energy={vita?.energy || 100}
        />
        
        <ContactShadows 
          opacity={0.4} 
          scale={10} 
          blur={2.4} 
          far={4.5} 
        />
        <Environment preset="city" />
      </Canvas>

      {/* HUD Info */}
      <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
        <div className="bg-black/40 backdrop-blur-md border border-white/10 p-3 rounded-xl">
          <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Status do Vita</div>
          <div className="flex items-center gap-3">
            <div className="flex flex-col">
              <span className="text-xs text-white font-medium">Energia</span>
              <div className="w-24 h-1.5 bg-white/10 rounded-full mt-1 overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 transition-all duration-500" 
                  style={{ width: `${vita?.energy || 100}%` }}
                />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-white font-medium">Humor</span>
              <div className="w-24 h-1.5 bg-white/10 rounded-full mt-1 overflow-hidden">
                <div 
                  className="h-full bg-amber-500 transition-all duration-500" 
                  style={{ width: `${vita?.happiness || 50}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
