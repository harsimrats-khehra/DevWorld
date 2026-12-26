import { Canvas } from '@react-three/fiber';
import { Loader } from '@react-three/drei';
import World from './World.jsx';

export default function GameCanvas({ onSelect, mobileVector, started, paused }) {
  return <>
    <Canvas shadows camera={{ position: [0, 5, 7], fov: 52 }} dpr={[1, 1.5]} gl={{ antialias: true, powerPreference: 'high-performance' }}>
      <World onSelect={onSelect} mobileVector={mobileVector} started={started} paused={paused}/>
    </Canvas>
    <Loader containerStyles={{ background: 'transparent' }} innerStyles={{ background: '#e4a34c' }} barStyles={{ background: '#e4a34c' }} dataStyles={{ color: '#fff' }}/>
  </>;
}
