import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles, Text } from '@react-three/drei';
import * as THREE from 'three';

function Tree({ position, scale = 1 }) {
  return <group position={position} scale={scale}>
    <mesh position={[0, .65, 0]} castShadow><cylinderGeometry args={[.12,.18,1.3,6]} /><meshStandardMaterial color="#76513c" /></mesh>
    <mesh position={[0,1.65,0]} castShadow><coneGeometry args={[.8,1.8,7]} /><meshStandardMaterial color="#287b65" flatShading /></mesh>
    <mesh position={[0,2.25,0]} castShadow><coneGeometry args={[.55,1.35,7]} /><meshStandardMaterial color="#3b9b75" flatShading /></mesh>
  </group>;
}

function Landmark({ position, color, title, onSelect, shape = 'box' }) {
  const [hover, setHover] = useState(false);
  const mesh = useRef();
  useFrame((state) => { if (mesh.current) mesh.current.rotation.y = Math.sin(state.clock.elapsedTime * .5 + position[0]) * .08; });
  return <group position={position}>
    <Float speed={1.1} floatIntensity={.15} rotationIntensity={.08}>
      <mesh ref={mesh} position={[0,1.25,0]} castShadow onPointerOver={(e)=>{e.stopPropagation();setHover(true)}} onPointerOut={()=>setHover(false)} onClick={(e)=>{e.stopPropagation();onSelect(title)}}>
        {shape === 'sphere' ? <dodecahedronGeometry args={[.8,0]} /> : <boxGeometry args={[1.35,1.5,1.15]} />}
        <meshStandardMaterial color={hover ? '#fff0b3' : color} emissive={color} emissiveIntensity={hover ? .5 : .12} flatShading />
      </mesh>
      <mesh position={[0,.36,0]} receiveShadow><cylinderGeometry args={[1.05,.9,.18,6]} /><meshStandardMaterial color="#26334a" /></mesh>
    </Float>
    <Text position={[0,2.45,0]} fontSize={.25} color="#f5f7ff" anchorX="center" outlineWidth={.025} outlineColor="#101827">{title}</Text>
    <pointLight position={[0,1.3,0]} color={color} intensity={hover ? 2.1 : .7} distance={4} />
  </group>;
}

function Player({ mobileVector, started }) {
  const group = useRef();
  const keys = useRef({});
  const direction = useMemo(() => new THREE.Vector3(), []);
  const cameraTarget = useMemo(() => new THREE.Vector3(), []);
  const [jumping, setJumping] = useState(false);
  const jumpVelocity = useRef(0);
  useFrame((state, delta) => {
    if (!group.current || !started) return;
    const k = keys.current;
    const forward = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0) + (mobileVector?.y || 0);
    const side = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0) + (mobileVector?.x || 0);
    direction.set(side,0,-forward);
    if (direction.lengthSq() > 1) direction.normalize();
    const speed = 5.2;
    group.current.position.x = THREE.MathUtils.clamp(group.current.position.x + direction.x * speed * delta, -12, 12);
    group.current.position.z = THREE.MathUtils.clamp(group.current.position.z + direction.z * speed * delta, -12, 12);
    if (direction.lengthSq() > .01) group.current.rotation.y = Math.atan2(direction.x, direction.z) + Math.PI;
    if (jumpVelocity.current) {
      group.current.position.y += jumpVelocity.current * delta;
      jumpVelocity.current -= 17 * delta;
      if (group.current.position.y <= 0) { group.current.position.y = 0; jumpVelocity.current = 0; setJumping(false); }
    }
    cameraTarget.set(group.current.position.x, 3.4, group.current.position.z + 6.8);
    state.camera.position.lerp(cameraTarget, 1 - Math.pow(.001, delta));
    state.camera.lookAt(group.current.position.x, 1.15, group.current.position.z - 1.2);
  });
  useEffect(() => {
    const down = e => { keys.current[e.code] = true; if (['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault(); if (e.code === 'Space' && !jumpVelocity.current) { jumpVelocity.current = 7; setJumping(true); } };
    const up = e => { keys.current[e.code] = false; };
    window.addEventListener('keydown',down); window.addEventListener('keyup',up);
    return () => { window.removeEventListener('keydown',down); window.removeEventListener('keyup',up); };
  }, []);
  return <group ref={group} position={[0,0,0]}>
    <mesh position={[0,.88,0]} castShadow><capsuleGeometry args={[.38,.85,5,8]} /><meshStandardMaterial color="#d8e4ff" flatShading /></mesh>
    <mesh position={[0,1.65,0]} castShadow><sphereGeometry args={[.32,12,10]} /><meshStandardMaterial color="#f0c7a4" flatShading /></mesh>
    <mesh position={[0,1.92,0]} castShadow><sphereGeometry args={[.33,10,6,0,Math.PI*2,0,Math.PI*.48]} /><meshStandardMaterial color="#243149" flatShading /></mesh>
    <mesh position={[-.17,.15,.05]} castShadow><boxGeometry args={[.22,.3,.42]} /><meshStandardMaterial color="#e4a34c" /></mesh>
    <mesh position={[.17,.15,.05]} castShadow><boxGeometry args={[.22,.3,.42]} /><meshStandardMaterial color="#e4a34c" /></mesh>
    {jumping && <Sparkles count={12} scale={1.5} size={3} color="#ffce78" />}
  </group>;
}

export default function World({ onSelect, mobileVector, started }) {
  return <>
    <color attach="background" args={['#9dbbd0']} />
    <fog attach="fog" args={['#9dbbd0', 18, 42]} />
    <ambientLight intensity={1.15} />
    <directionalLight position={[7,12,5]} intensity={2.2} castShadow shadow-mapSize={[2048,2048]} />
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.12,0]} receiveShadow><circleGeometry args={[18,64]} /><meshStandardMaterial color="#759b78" flatShading /></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.16,0]}><ringGeometry args={[14,18,64]} /><meshStandardMaterial color="#496c67" /></mesh>
    {Array.from({length:18},(_,i)=><Tree key={i} position={[Math.cos(i*2.4)*11,0,Math.sin(i*2.4)*11]} scale={.7+(i%3)*.18} />)}
    <Landmark position={[-6,0,-5]} color="#e4a34c" title="ABOUT" onSelect={onSelect} />
    <Landmark position={[0,0,-8]} color="#6c8fe8" title="PROJECTS" onSelect={onSelect} shape="sphere" />
    <Landmark position={[6,0,-5]} color="#55b9a0" title="SKILLS" onSelect={onSelect} />
    <Landmark position={[-7,0,3]} color="#ad82d9" title="JOURNEY" onSelect={onSelect} shape="sphere" />
    <Landmark position={[7,0,3]} color="#dc7e75" title="CONTACT" onSelect={onSelect} />
    <Player mobileVector={mobileVector} started={started} />
    <Sparkles count={90} scale={[28,8,28]} size={2} speed={.25} opacity={.45} color="#ffffff" />
  </>;
}