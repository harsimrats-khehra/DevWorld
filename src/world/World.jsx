import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles, Text } from '@react-three/drei';
import * as THREE from 'three';

function GroundPatch({ position, scale = 1, tint = 0 }) {
  const colors = ['#91ad7c', '#a2b687', '#829f76', '#b0b98a'];
  return <mesh position={position} rotation={[-Math.PI / 2, 0, tint * .73]} scale={[scale, scale * .72, 1]} receiveShadow>
    <circleGeometry args={[1, 9]}/>
    <meshStandardMaterial color={colors[tint % colors.length]} transparent opacity={.42} roughness={1} depthWrite={false}/>
  </mesh>;
}

function Tree({ position, scale = 1, tint = 0 }) {
  const greens = ['#287b65', '#347e68', '#3b8a70', '#4b8c68', '#246b61'];
  const canopy = greens[tint % greens.length];
  const broad = tint % 3 === 1;
  return <group position={position} scale={scale} rotation={[0, tint * 1.83, 0]}>
    <mesh position={[0, .58, 0]} castShadow><cylinderGeometry args={[.13, .2, 1.16, 7]}/><meshStandardMaterial color="#76513c" roughness={1}/></mesh>
    {broad ? <>
      <mesh position={[0, 1.42, 0]} castShadow><dodecahedronGeometry args={[.82, 1]}/><meshStandardMaterial color={canopy} flatShading roughness={1}/></mesh>
      <mesh position={[-.38, 1.62, .08]} scale={[.68, .78, .7]} castShadow><dodecahedronGeometry args={[.58, 0]}/><meshStandardMaterial color="#4b9b78" flatShading/></mesh>
      <mesh position={[.38, 1.48, -.08]} scale={[.62, .72, .64]} castShadow><dodecahedronGeometry args={[.58, 0]}/><meshStandardMaterial color="#78a96f" flatShading/></mesh>
    </> : <>
      <mesh position={[0, 1.38, 0]} castShadow><coneGeometry args={[.78, 1.5, 7]}/><meshStandardMaterial color={canopy} flatShading/></mesh>
      <mesh position={[0, 2.02, 0]} castShadow><coneGeometry args={[.53, 1.18, 7]}/><meshStandardMaterial color="#4b9b78" flatShading/></mesh>
      {tint % 2 === 0 && <mesh position={[0, 2.48, 0]} castShadow><coneGeometry args={[.3, .78, 7]}/><meshStandardMaterial color="#82b77b" flatShading/></mesh>}
    </>}
    <mesh position={[.22, 1.3, .12]} castShadow><dodecahedronGeometry args={[.18, 0]}/><meshStandardMaterial color="#a7b879" flatShading/></mesh>
    <mesh position={[-.17, .12, .08]} scale={[.42, .12, .36]}><sphereGeometry args={[1, 7, 5]}/><meshStandardMaterial color="#8b9d68" roughness={1}/></mesh>
  </group>;
}


function GrassTuft({ position, scale = 1, tint = 0 }) {
  const colors = ['#477b58', '#5b8b5c', '#78975f'];
  const color = colors[tint % colors.length];
  return <group position={position} scale={scale} rotation={[0, (tint * 1.7) % (Math.PI * 2), 0]}>
    <mesh position={[-.11, .19, 0]} rotation={[0, 0, -.22]}><coneGeometry args={[.075, .42, 5]}/><meshStandardMaterial color={color} flatShading/></mesh>
    <mesh position={[.08, .23, .035]} rotation={[0, 0, .18]}><coneGeometry args={[.085, .5, 5]}/><meshStandardMaterial color={color} flatShading/></mesh>
    <mesh position={[.015, .16, -.1]} rotation={[.12, 0, .08]}><coneGeometry args={[.065, .34, 5]}/><meshStandardMaterial color="#91a96c" flatShading/></mesh>
  </group>;
}

function FlowerPatch({ position, tint = 0 }) {
  const colors = ['#f0c878', '#e9a5a0', '#c8b4e8', '#f1e6c2'];
  const petal = colors[tint % colors.length];
  return <group position={position}>
    {[-.22, 0, .2].map((x, index) => <group key={index} position={[x, 0, index === 1 ? .12 : -.08]}>
      <mesh position={[0, .19 + (index % 2) * .04, 0]}><cylinderGeometry args={[.012, .018, .38, 5]}/><meshStandardMaterial color="#64885b"/></mesh>
      <mesh position={[0, .4 + (index % 2) * .04, 0]}><dodecahedronGeometry args={[.085, 0]}/><meshStandardMaterial color={petal} emissive={petal} emissiveIntensity={.12} flatShading/></mesh>
    </group>)}
  </group>;
}

function FloatingShard({ position, scale = 1, tint = 0 }) {
  const colors = ['#527b83', '#648b89', '#788d83'];
  return <Float speed={.35 + tint * .025} rotationIntensity={.12} floatIntensity={.1}>
    <group position={position} scale={scale}>
      <mesh rotation={[.18 + tint * .04, .3 + tint * .11, .12]} castShadow>
        <dodecahedronGeometry args={[1, 0]}/>
        <meshStandardMaterial color={colors[tint % colors.length]} roughness={.92} flatShading/>
      </mesh>
      <mesh position={[.12, -.18, .22]} rotation={[.2, .4, .1]}>
        <octahedronGeometry args={[.34, 0]}/>
        <meshBasicMaterial color="#9ce7e4" transparent opacity={.62}/>
      </mesh>
    </group>
  </Float>;
}

function CliffCascade({ position, rotation = 0, tint = 0 }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.45, 0),
    new THREE.Vector3(.12, .82, .035),
    new THREE.Vector3(-.08, .05, .02),
    new THREE.Vector3(.08, -.72, -.025),
    new THREE.Vector3(.02, -1.72, 0),
  ]), []);
  const color = tint % 2 ? '#9edce4' : '#b7e7e9';
  return <group position={position} rotation={[0, rotation, 0]}>
    <mesh>
      <tubeGeometry args={[curve, 24, .105, 7, false]}/>
      <meshBasicMaterial color={color} transparent opacity={.38} depthWrite={false}/>
    </mesh>
    <mesh position={[.025, -.12, .07]}>
      <tubeGeometry args={[curve, 24, .027, 5, false]}/>
      <meshBasicMaterial color="#e2ffff" transparent opacity={.48} depthWrite={false}/>
    </mesh>
    <group position={[0, -1.62, 0]}>
      <mesh scale={[.48, .12, .32]}>
        <sphereGeometry args={[1, 9, 6]}/>
        <meshBasicMaterial color="#b8e9ed" transparent opacity={.24} depthWrite={false}/>
      </mesh>
      <Sparkles count={5} scale={[.8, .35, .8]} size={1.5} speed={.35} color="#c9f6ff"/>
    </group>
  </group>;
}

function CliffBoulder({ position, scale = 1, tint = 0 }) {
  const rock = ['#526c68', '#64766b', '#536873'][tint % 3];
  return <group position={position} scale={scale} rotation={[.18 * tint, tint * .7, .12]}>
    <mesh castShadow>
      <dodecahedronGeometry args={[.72, 0]}/>
      <meshStandardMaterial color={rock} roughness={1} flatShading}/>
    </mesh>
    <mesh position={[.05, .35, .02]} scale={[.72, .18, .7]}>
      <dodecahedronGeometry args={[.55, 0]}/>
      <meshStandardMaterial color="#6e9270" roughness={1} flatShading/>
    </mesh>
  </group>;
}

function PathBeacon({ position, color = '#e4b875' }) {
  return <group position={position}>
    <mesh position={[0, .12, 0]}><cylinderGeometry args={[.22, .28, .24, 8]}/><meshStandardMaterial color="#34495a" metalness={.4} roughness={.55}/></mesh>
    <mesh position={[0, .48, 0]}><cylinderGeometry args={[.075, .12, .52, 7]}/><meshStandardMaterial color="#8b7659" metalness={.25}/></mesh>
    <mesh position={[0, .79, 0]}><icosahedronGeometry args={[.17, 0]}/><meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.25} flatShading/></mesh>
    <pointLight position={[0, .82, 0]} color={color} intensity={.65} distance={3.2}/>
  </group>;
}

function LandmarkArchitecture({ title, color }) {
  const stone = '#536879';
  const light = '#b9c9c7';
  const glow = color;
  return <group>
    {title === 'ABOUT' && <>
      <mesh position={[0, .62, -.72]} castShadow><boxGeometry args={[1.18, .82, .9]}/><meshStandardMaterial color={stone} flatShading/></mesh>
      <mesh position={[0, 1.13, -.72]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[.88, .58, 4]}/><meshStandardMaterial color="#c18c5a" flatShading/></mesh>
      <mesh position={[0, .68, -.245]}><boxGeometry args={[.22, .42, .035]}/><meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={.55}/></mesh>
      <mesh position={[-.42, .72, -.245]}><boxGeometry args={[.18, .2, .035]}/><meshStandardMaterial color="#d9edf0" emissive="#9ed9e5" emissiveIntensity={.25}/></mesh>
      <mesh position={[.42, .72, -.245]}><boxGeometry args={[.18, .2, .035]}/><meshStandardMaterial color="#d9edf0" emissive="#9ed9e5" emissiveIntensity={.25}/></mesh>
    </>}
    {title === 'EXPERIENCE' && <>
      {[-.48, .48].map((x) => <mesh key={x} position={[x, .88, -.55]} castShadow><cylinderGeometry args={[.13, .17, 1.35, 8]}/><meshStandardMaterial color={light} metalness={.35} roughness={.48}/></mesh>)}
      <mesh position={[0, 1.57, -.55]}><boxGeometry args={[1.25, .18, .36]}/><meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={.45}/></mesh>
      <mesh position={[0, .28, -.55]}><boxGeometry args={[1.42, .16, .52]}/><meshStandardMaterial color={stone}/></mesh>
      <mesh position={[0, 1.82, -.55]}><coneGeometry args={[.78, .42, 5]}/><meshStandardMaterial color="#c5d3dc" flatShading/></mesh>
    </>}
    {title === 'SKILLS' && <>
      <mesh position={[-.62, .55, -.45]} rotation={[0, 0, .18]}><octahedronGeometry args={[.48, 0]}/><meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={.5} flatShading/></mesh>
      <mesh position={[.62, .7, -.48]} rotation={[.15, 0, -.2]}><octahedronGeometry args={[.62, 0]}/><meshStandardMaterial color="#7bd4c0" emissive="#2d8c7b" emissiveIntensity={.35} flatShading/></mesh>
      <mesh position={[0, .42, -.9]} rotation={[0, 0, .1]}><octahedronGeometry args={[.34, 0]}/><meshStandardMaterial color="#c9e8d6" emissive="#8bd8bd" emissiveIntensity={.25} flatShading/></mesh>
      <mesh position={[0, .3, -.55]}><cylinderGeometry args={[.07, .12, .48, 6]}/><meshStandardMaterial color={stone}/></mesh>
    </>}
    {title === 'PROJECTS' && <>
      <mesh position={[0, .62, -.72]} castShadow><boxGeometry args={[1.35, .8, .95]}/><meshStandardMaterial color="#4a5b69" flatShading/></mesh>
      <mesh position={[0, 1.13, -.72]}><boxGeometry args={[1.55, .12, 1.12]}/><meshStandardMaterial color="#c58b55" flatShading/></mesh>
      <mesh position={[.48, 1.42, -.88]}><cylinderGeometry args={[.11, .16, .55, 6]}/><meshStandardMaterial color={stone}/></mesh>
      <mesh position={[-.3, .66, -.225]}><boxGeometry args={[.38, .35, .035]}/><meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={.6}/></mesh>
      <mesh position={[.35, .48, -.225]}><boxGeometry args={[.28, .42, .035]}/><meshStandardMaterial color="#b8dce5" emissive="#79b9d1" emissiveIntensity={.35}/></mesh>
    </>}
    {title === 'TROPHIES' && <>
      {[-.58, 0, .58].map((x, i) => <mesh key={x} position={[x, .68 + (i === 1 ? .18 : 0), -.55]}><cylinderGeometry args={[.12, .16, i === 1 ? 1.35 : 1, 8]}/><meshStandardMaterial color={i === 1 ? glow : light} metalness={.45} roughness={.35} emissive={i === 1 ? glow : '#000000'} emissiveIntensity={.28}/></mesh>)}
      <mesh position={[0, 1.42, -.55]}><torusGeometry args={[.42, .09, 8, 20]}/><meshStandardMaterial color="#e6c47b" metalness={.65} roughness={.28} emissive="#a87931" emissiveIntensity={.45}/></mesh>
      <mesh position={[0, .2, -.55]}><boxGeometry args={[1.65, .16, .48]}/><meshStandardMaterial color={stone}/></mesh>
    </>}
    {title === 'BOOKS' && <>
      {[-.5, 0, .5].map((x, i) => <group key={x} position={[x, .35, -.55]} rotation={[0, 0, (i - 1) * .12]}>
        <mesh position={[0, .18, 0]}><boxGeometry args={[.38, .36, .48]}/><meshStandardMaterial color={['#b96e58','#638c9e','#c6a66e'][i]} flatShading/></mesh>
        <mesh position={[0, .18, .247]}><boxGeometry args={[.025, .28, .012]}/><meshStandardMaterial color="#f0dfbd"/></mesh>
      </group>)}
      <mesh position={[0, .83, -.55]}><boxGeometry args={[1.45, .1, .62]}/><meshStandardMaterial color={stone}/></mesh>
      <mesh position={[0, .22, -.55]}><boxGeometry args={[1.55, .12, .68]}/><meshStandardMaterial color={stone}/></mesh>
    </>}
    {title === 'DEV LOG' && <>
      <mesh position={[0, .78, -.72]} rotation={[-.08, 0, 0]} castShadow><boxGeometry args={[1.25, .88, .18]}/><meshStandardMaterial color="#29394b" metalness={.35} roughness={.42}/></mesh>
      <mesh position={[0, .82, -.615]}><boxGeometry args={[1.02, .62, .025]}/><meshStandardMaterial color="#142b3c" emissive="#174c63" emissiveIntensity={.3}/></mesh>
      {[-.16, 0, .16].map((y, i) => <mesh key={y} position={[-.18 + i * .1, .82 + y, -.59]}><boxGeometry args={[.42 - i * .06, .025, .012]}/><meshBasicMaterial color={i === 1 ? glow : '#8cc7d1'}/></mesh>)}
      <mesh position={[0, .28, -.72]}><boxGeometry args={[1.5, .14, .55]}/><meshStandardMaterial color={stone}/></mesh>
    </>}
    {title === 'CONTACT' && <>
      {[-.58, .58].map((x) => <mesh key={x} position={[x, .85, -.62]}><boxGeometry args={[.2, 1.35, .22]}/><meshStandardMaterial color={light} metalness={.25}/></mesh>)}
      <mesh position={[0, 1.52, -.62]}><boxGeometry args={[1.45, .2, .28]}/><meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={.42}/></mesh>
      <mesh position={[0, .3, -.62]}><boxGeometry args={[1.65, .16, .48]}/><meshStandardMaterial color={stone}/></mesh>
      <mesh position={[0, 1.02, -.48]}><torusGeometry args={[.28, .035, 6, 24]}/><meshStandardMaterial color="#f2d9a8" emissive="#c49a58" emissiveIntensity={.45}/></mesh>
    </>}
  </group>;
}

function Landmark({ position, color, title, onSelect, shape = 'box' }) {
  const [hover, setHover] = useState(false);
  const crystal = useRef();
  const halo = useRef();
  useFrame((state) => {
    if (crystal.current) {
      crystal.current.rotation.y = state.clock.elapsedTime * .32 + position[0] * .1;
      crystal.current.position.y = 1.28 + Math.sin(state.clock.elapsedTime * 1.4 + position[2]) * .09;
    }
    if (halo.current) halo.current.rotation.z = state.clock.elapsedTime * .28;
  });
  return <group position={position}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, .025, 0]}><ringGeometry args={[1.05, 1.42, 48]}/><meshBasicMaterial color={color} transparent opacity={hover ? .8 : .35}/></mesh>
    <mesh position={[0, .12, 0]}><cylinderGeometry args={[.78, .96, .26, 8]}/><meshStandardMaterial color="#26364a" metalness={.35} roughness={.5}/></mesh>
    <mesh position={[0, .26, 0]}><cylinderGeometry args={[.55, .72, .08, 8]}/><meshStandardMaterial color={color} emissive={color} emissiveIntensity={.4}/></mesh>
    <LandmarkArchitecture title={title} color={color}/>
    <Float speed={1.15} floatIntensity={.16} rotationIntensity={.08}>
      <mesh ref={crystal} position={[0, 1.28, 0]} castShadow
        onPointerOver={(event) => { event.stopPropagation(); setHover(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHover(false); document.body.style.cursor = 'auto'; }}
        onClick={(event) => { event.stopPropagation(); onSelect(title); }}>
        {shape === 'sphere' ? <dodecahedronGeometry args={[.72, 0]}/> : <octahedronGeometry args={[.82, 0]}/>}
        <meshStandardMaterial color={hover ? '#fff0bd' : color} emissive={color} emissiveIntensity={hover ? .9 : .28} flatShading metalness={.12} roughness={.32}/>
      </mesh>
      <mesh ref={halo} position={[0, 1.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.05, .025, 6, 48]}/><meshBasicMaterial color={color} transparent opacity={hover ? .9 : .48}/>
      </mesh>
    </Float>
    <mesh position={[0, 2.02, 0]}><cylinderGeometry args={[.035, .18, 1.1, 8, 1, true]}/><meshBasicMaterial color={color} transparent opacity={hover ? .16 : .075} side={THREE.DoubleSide}/></mesh>
    <Text position={[0, 2.55, 0]} fontSize={.25} color="#f5f7ff" anchorX="center" outlineWidth={.03} outlineColor="#172334">{title}</Text>
    <pointLight position={[0, 1.3, 0]} color={color} intensity={hover ? 2.4 : .8} distance={5}/>
  </group>;
}

function Portal() {
  const ring = useRef();
  useFrame((state) => { if (ring.current) ring.current.rotation.z = Math.sin(state.clock.elapsedTime * .4) * .08; });
  return <group position={[0, 0, -1.1]}>
    <mesh position={[0, .16, 0]}><cylinderGeometry args={[1.75, 2.05, .32, 10]}/><meshStandardMaterial color="#32465a" metalness={.35} roughness={.6}/></mesh>
    <mesh position={[0, .34, 0]}><cylinderGeometry args={[1.42, 1.62, .08, 10]}/><meshStandardMaterial color="#d6a35e" metalness={.55} roughness={.38}/></mesh>
    <group ref={ring} position={[0, 2.1, 0]}>
      <mesh rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[1.12, .09, 10, 48]}/><meshStandardMaterial color="#e9b76f" emissive="#b77736" emissiveIntensity={.7} metalness={.45}/></mesh>
      <mesh><circleGeometry args={[.92, 40]}/><meshBasicMaterial color="#5b93a5" transparent opacity={.18} side={THREE.DoubleSide}/></mesh>
    </group>
    <Text position={[0, 3.65, 0]} fontSize={.22} color="#f7e6c9" anchorX="center" outlineWidth={.025} outlineColor="#142335">THE BUILDER'S GROVE</Text>
    <pointLight position={[0, 2.2, 0]} color="#e4a34c" intensity={1.6} distance={7}/>
  </group>;
}

function WebLine({ points, color = '#7fd8f4', radius = .012 }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point))), [points]);
  return <mesh>
    <tubeGeometry args={[curve, 18, radius, 5, false]}/>
    <meshBasicMaterial color={color}/>
  </mesh>;
}

function CloudBank({ position, scale = 1, tint = 0 }) {
  const shades = ['#eef7f7', '#dcecf0', '#e5edf4'];
  const color = shades[tint % shades.length];
  return <Float speed={.18 + tint * .012} rotationIntensity={.025} floatIntensity={.12}>
    <group position={position} scale={scale}>
      <mesh position={[-1.05, 0, 0]} scale={[1.45, .42, .72]}>
        <sphereGeometry args={[1, 12, 8]}/>
        <meshBasicMaterial color={color} transparent opacity={.16} depthWrite={false}/>
      </mesh>
      <mesh position={[0, .18, 0]} scale={[1.2, .58, .82]}>
        <sphereGeometry args={[1, 12, 8]}/>
        <meshBasicMaterial color={color} transparent opacity={.2} depthWrite={false}/>
      </mesh>
      <mesh position={[1.05, -.04, .08]} scale={[1.35, .38, .7]}>
        <sphereGeometry args={[1, 12, 8]}/>
        <meshBasicMaterial color={color} transparent opacity={.15} depthWrite={false}/>
      </mesh>
      <mesh position={[.2, .34, -.08]} scale={[.68, .34, .55]}>
        <sphereGeometry args={[1, 10, 8]}/>
        <meshBasicMaterial color="#ffffff" transparent opacity={.12} depthWrite={false}/>
      </mesh>
    </group>
  </Float>;
}

const WORLD_COLLIDERS = [
  // Landmark bases.
  [-6, -5, 1.12], [0, -9, 1.12], [6, -5, 1.12], [-8, 2, 1.12],
  [8, 2, 1.12], [-5, 8, 1.12], [5, 8, 1.12], [1, 13, 1.12],
  // Portal platform and the slim path beacons.
  [0, -1.1, 1.82], [-.95, 4.4, .4], [.85, 2.15, .4],
  [-1.6, -.65, .4], [-2.15, -3.55, .4], [-1.15, -6.15, .4],
];

function Player({ mobileVector, started, paused }) {
  const group = useRef();
  const body = useRef();
  const leftArm = useRef();
  const rightArm = useRef();
  const leftLeg = useRef();
  const rightLeg = useRef();
  const keys = useRef({});
  const direction = useMemo(() => new THREE.Vector3(), []);
  const cameraTarget = useMemo(() => new THREE.Vector3(), []);
  const [jumping, setJumping] = useState(false);
  const [lying, setLying] = useState(false);
  const [webShot, setWebShot] = useState(false);
  const [landing, setLanding] = useState(false);
  const jumpVelocity = useRef(0);
  const webTimer = useRef(0);
  const landingTimer = useRef(0);
  const wasAirborne = useRef(false);

  useFrame((state, delta) => {
    if (!group.current || !started || paused) return;
    // Avoid large movement and physics jumps after a background-tab pause.
    const frameDelta = Math.min(delta, 0.05);
    const input = keys.current;
    const forward = (input.KeyW || input.ArrowUp ? 1 : 0) - (input.KeyS || input.ArrowDown ? 1 : 0) + (mobileVector?.y || 0);
    const side = (input.KeyD || input.ArrowRight ? 1 : 0) - (input.KeyA || input.ArrowLeft ? 1 : 0) + (mobileVector?.x || 0);
    direction.set(side, 0, -forward);
    if (direction.lengthSq() > 1) direction.normalize();
    const speed = 5.5;
    if (lying) direction.set(0, 0, 0);
    const moving = direction.lengthSq() > .01;
    let nextX = group.current.position.x + direction.x * speed * frameDelta;
    let nextZ = group.current.position.z + direction.z * speed * frameDelta;

    // Keep the player outside landmark structures while allowing close interaction.
    for (let pass = 0; pass < 2; pass += 1) {
      for (const [landmarkX, landmarkZ, radius] of WORLD_COLLIDERS) {
        const offsetX = nextX - landmarkX;
        const offsetZ = nextZ - landmarkZ;
        const distance = Math.hypot(offsetX, offsetZ);
        if (distance < radius) {
          // Resolve a zero-distance overlap deterministically, even when the player is stationary.
          const directionLength = Math.hypot(direction.x, direction.z);
          const pushX = distance > 0.001
            ? offsetX / distance
            : directionLength > 0.001 ? -direction.x / directionLength : 1;
          const pushZ = distance > 0.001
            ? offsetZ / distance
            : directionLength > 0.001 ? -direction.z / directionLength : 0;
          nextX = landmarkX + pushX * radius;
          nextZ = landmarkZ + pushZ * radius;
        }
      }
    }
    group.current.position.x = nextX;
    group.current.position.z = nextZ;
    const islandLimit = 14.2;
    const distanceFromCenter = Math.hypot(group.current.position.x, group.current.position.z);
    if (distanceFromCenter > islandLimit) {
      const scale = islandLimit / distanceFromCenter;
      group.current.position.x *= scale;
      group.current.position.z *= scale;
    }
    if (moving) group.current.rotation.y = Math.atan2(direction.x, direction.z);
    const stride = moving && !jumpVelocity.current && !lying ? Math.sin(state.clock.elapsedTime * 10) * .48 : 0;
    if (body.current) {
      const torsoTilt = lying ? Math.PI / 2 : jumping ? -.16 : landing ? .12 : 0;
      body.current.rotation.x = THREE.MathUtils.damp(body.current.rotation.x, torsoTilt, 8, frameDelta);
      const runBob = moving && !jumping && !lying ? .035 + Math.abs(Math.sin(state.clock.elapsedTime * 10)) * .055 : 0;
      const idleBreath = !moving && !jumping && !lying ? Math.sin(state.clock.elapsedTime * 2.1) * .018 : 0;
      body.current.position.y = runBob + idleBreath;
    }
    const armSwing = lying ? -.7 : jumping ? -1.18 : landing ? .58 : stride;
    const armSpread = jumping ? .34 : landing ? .18 : 0;
    if (leftArm.current) {
      leftArm.current.rotation.x = THREE.MathUtils.damp(leftArm.current.rotation.x, armSwing, 10, frameDelta);
      leftArm.current.rotation.z = THREE.MathUtils.damp(leftArm.current.rotation.z, -armSpread, 10, frameDelta);
    }
    if (rightArm.current) {
      rightArm.current.rotation.x = THREE.MathUtils.damp(rightArm.current.rotation.x, lying ? -.7 : jumping ? -1.18 : landing ? .58 : -stride, 10, frameDelta);
      rightArm.current.rotation.z = THREE.MathUtils.damp(rightArm.current.rotation.z, armSpread, 10, frameDelta);
    }
    const legPose = lying ? 0 : jumping ? -.34 : landing ? .42 : stride;
    if (leftLeg.current) leftLeg.current.rotation.x = THREE.MathUtils.damp(leftLeg.current.rotation.x, -legPose, 10, frameDelta);
    if (rightLeg.current) rightLeg.current.rotation.x = THREE.MathUtils.damp(rightLeg.current.rotation.x, legPose, 10, frameDelta);
    if (webTimer.current > 0) {
      webTimer.current -= frameDelta;
      if (webTimer.current <= 0) setWebShot(false);
    }
    if (landingTimer.current > 0) {
      landingTimer.current -= frameDelta;
      if (landingTimer.current <= 0) setLanding(false);
    }
    if (jumpVelocity.current) {
      wasAirborne.current = true;
      group.current.position.y += jumpVelocity.current * frameDelta;
      jumpVelocity.current -= 18 * frameDelta;
      if (group.current.position.y <= .19) {
        group.current.position.y = .19;
        jumpVelocity.current = 0;
        setJumping(false);
        if (wasAirborne.current) {
          setLanding(true);
          landingTimer.current = .48;
          wasAirborne.current = false;
        }
      }
    }
    // Keep the hero large enough on screen for the suit and mask details to read.
    cameraTarget.set(group.current.position.x, 3.55, group.current.position.z + 6.35);
    state.camera.position.lerp(cameraTarget, 1 - Math.pow(.001, frameDelta));
    state.camera.lookAt(group.current.position.x, 1.12, group.current.position.z - .85);
  });

  useEffect(() => {
    const clearKeys = () => { keys.current = {}; };
    const down = (event) => {
      const movementKey = ['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.code);
      if (movementKey) event.preventDefault();
      if (paused) return;
      keys.current[event.code] = true;
      if (event.code === 'Space' && !jumpVelocity.current) { jumpVelocity.current = 7.4; setJumping(true); setLying(false); }
      if (event.code === 'KeyE' && !event.repeat) { setWebShot(true); webTimer.current = .52; }
      if (event.code === 'KeyL' && !event.repeat) setLying((current) => !current);
    };
    const up = (event) => { keys.current[event.code] = false; };
    const clearWhenHidden = () => { if (document.hidden) clearKeys(); };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', clearKeys);
    document.addEventListener('visibilitychange', clearWhenHidden);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', clearKeys);
      document.removeEventListener('visibilitychange', clearWhenHidden);
    };
  }, [paused]);

  useEffect(() => {
    if (paused) keys.current = {};
  }, [paused]);

  const red = '#d92736';
  const deepRed = '#8f1729';
  const blue = '#174c9b';
  const dark = '#111b31';
  const eye = '#f4fbff';
  return <group ref={group} position={[0, .19, 7]}>
    <group ref={body}>
      {/* Compact cel-shaded torso and spider insignia */}
      <mesh position={[0, .91, 0]} castShadow>
        <capsuleGeometry args={[.34, .55, 5, 10]}/>
        <meshToonMaterial color={red}/>
      </mesh>
      {/* Raised spider insignia with a readable silhouette */}
      <group position={[0, .99, .326]}>
        <mesh scale={[.075, .12, .035]}><sphereGeometry args={[1, 12, 8]}/><meshToonMaterial color={dark}/></mesh>
        <mesh position={[0, -.105, 0]} scale={[.105, .07, .04]}><sphereGeometry args={[1, 12, 8]}/><meshToonMaterial color={dark}/></mesh>
        <WebLine points={[[0, .035, .012], [-.14, .12, .015], [-.22, .18, 0]]} color={dark} radius={.025}/>
        <WebLine points={[[0, .035, .012], [.14, .12, .015], [.22, .18, 0]]} color={dark} radius={.025}/>
        <WebLine points={[[-.02, -.04, .012], [-.16, -.02, .015], [-.24, -.1, 0]]} color={dark} radius={.023}/>
        <WebLine points={[[.02, -.04, .012], [.16, -.02, .015], [.24, -.1, 0]]} color={dark} radius={.023}/>
        <WebLine points={[[-.02, -.13, .012], [-.13, -.19, .015], [-.18, -.25, 0]]} color={dark} radius={.02}/>
        <WebLine points={[[.02, -.13, .012], [.13, -.19, .015], [.18, -.25, 0]]} color={dark} radius={.02}/>
      </group>
      {/* Fine suit seams catch the light without cluttering the silhouette */}
      <WebLine points={[[-.22, 1.27, .18], [-.12, 1.19, .27], [0, 1.16, .31], [.12, 1.19, .27], [.22, 1.27, .18]]} color="#ff8790" radius={.009}/>
      <WebLine points={[[-.25, .76, .2], [-.12, .7, .28], [0, .68, .3], [.12, .7, .28], [.25, .76, .2]]} color="#ff8790" radius={.008}/>
      {/* Mask */}
      <group position={[0, 1.62, 0]}>
        <mesh castShadow><sphereGeometry args={[.34, 20, 16]}/><meshToonMaterial color={red}/></mesh>
        {/* Dark eye surrounds give the lenses a sharper comic-book outline */}
        <mesh position={[-.145, .015, .269]} rotation={[0, -.22, -.16]} scale={[.132, .19, .05]}>
          <sphereGeometry args={[1, 14, 10]}/><meshToonMaterial color={dark}/>
        </mesh>
        <mesh position={[.145, .015, .269]} rotation={[0, .22, .16]} scale={[.132, .19, .05]}>
          <sphereGeometry args={[1, 14, 10]}/><meshToonMaterial color={dark}/>
        </mesh>
        <mesh position={[-.145, .015, .306]} rotation={[0, -.22, -.16]} scale={[.102, .155, .045]}>
          <sphereGeometry args={[1, 14, 10]}/><meshToonMaterial color={eye}/>
        </mesh>
        <mesh position={[.145, .015, .306]} rotation={[0, .22, .16]} scale={[.102, .155, .045]}>
          <sphereGeometry args={[1, 14, 10]}/><meshToonMaterial color={eye}/>
        </mesh>
        {/* Radial web pattern across the crown and cheeks */}
        <WebLine points={[[0, .33, .02], [0, .2, .15], [0, .04, .31], [0, -.12, .29], [0, -.29, .13]]} color={deepRed} radius={.009}/>
        <WebLine points={[[-.3, .12, .04], [-.17, .08, .21], [0, .04, .31], [.17, .08, .21], [.3, .12, .04]]} color={deepRed} radius={.009}/>
        <WebLine points={[[-.29, -.1, .05], [-.14, -.12, .23], [0, -.14, .3], [.14, -.12, .23], [.29, -.1, .05]]} color={deepRed} radius={.009}/>
        <WebLine points={[[-.24, .25, .09], [-.12, .18, .22], [0, .16, .31], [.12, .18, .22], [.24, .25, .09]]} color={deepRed} radius={.008}/>
        <WebLine points={[[-.24, -.22, .1], [-.12, -.2, .23], [0, -.22, .3], [.12, -.2, .23], [.24, -.22, .1]]} color={deepRed} radius={.008}/>
      </group>
      {/* Blue waist and red/blue boots */}
      <mesh position={[0, .56, 0]} scale={[.29, .19, .28]}><sphereGeometry args={[1, 10, 8]}/><meshToonMaterial color={blue}/></mesh>
      <group ref={leftLeg} position={[-.17, .48, 0]}>
        <mesh position={[0, -.19, 0]} castShadow><capsuleGeometry args={[.145, .34, 4, 8]}/><meshToonMaterial color={blue}/></mesh>
        <mesh position={[0, -.43, .055]} castShadow><capsuleGeometry args={[.15, .18, 4, 8]}/><meshToonMaterial color={red}/></mesh>
      </group>
      <group ref={rightLeg} position={[.17, .48, 0]}>
        <mesh position={[0, -.19, 0]} castShadow><capsuleGeometry args={[.145, .34, 4, 8]}/><meshToonMaterial color={blue}/></mesh>
        <mesh position={[0, -.43, .055]} castShadow><capsuleGeometry args={[.15, .18, 4, 8]}/><meshToonMaterial color={red}/></mesh>
      </group>
      {/* Articulated arms */}
      <group ref={leftArm} position={[-.37, 1.17, 0]}>
        <mesh position={[0, -.19, 0]} rotation={[0, 0, -.16]} castShadow><capsuleGeometry args={[.13, .34, 4, 8]}/><meshToonMaterial color={red}/></mesh>
        <mesh position={[-.035, -.44, .015]} castShadow><capsuleGeometry args={[.115, .22, 4, 8]}/><meshToonMaterial color={blue}/></mesh>
        <mesh position={[-.035, -.59, .025]} castShadow><sphereGeometry args={[.12, 10, 8]}/><meshToonMaterial color={red}/></mesh>
      </group>
      <group ref={rightArm} position={[.37, 1.17, 0]}>
        <mesh position={[0, -.19, 0]} rotation={[0, 0, .16]} castShadow><capsuleGeometry args={[.13, .34, 4, 8]}/><meshToonMaterial color={red}/></mesh>
        <mesh position={[.035, -.44, .015]} castShadow><capsuleGeometry args={[.115, .22, 4, 8]}/><meshToonMaterial color={blue}/></mesh>
        <mesh position={[.035, -.59, .025]}><sphereGeometry args={[.12, 10, 8]}/><meshToonMaterial color={red}/></mesh>
      </group>
      {/* Wrist web-shoot: a short, bright strand fired in the direction the hero faces */}
      {webShot && <>
        <WebLine points={[[.39, .62, .02], [.48, .7, .42], [.56, .82, 1.05], [.7, 1.02, 1.8], [.82, 1.2, 2.65]]} color="#e8fbff" radius={.026}/>
        <WebLine points={[[.39, .62, .02], [.48, .7, .42], [.56, .82, 1.05], [.7, 1.02, 1.8], [.82, 1.2, 2.65]]} color="#78dfff" radius={.009}/>
        <Sparkles count={10} scale={[.8, .8, 1.2]} position={[.65, 1, -1.6]} size={2} color="#c9f5ff"/>
      </>}
      {jumping && <Sparkles count={14} scale={1.5} size={3} color="#8feaff"/>}
      {landing && <group position={[0, -.36, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[.28, 1.05, 32]}/>
          <meshBasicMaterial color="#a8eaff" transparent opacity={.68}/>
        </mesh>
        <Sparkles count={18} scale={[1.8, .25, 1.8]} size={2.5} color="#b9f1ff"/>
      </group>}
    </group>
  </group>;
}

function Island() {
  const path = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, .035, 7), new THREE.Vector3(0, .035, 4),
    new THREE.Vector3(0, .035, 1.8), new THREE.Vector3(-1.2, .035, -1),
    new THREE.Vector3(-2, .035, -4), new THREE.Vector3(0, .035, -7),
  ]), []);
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.52, 0]} receiveShadow><circleGeometry args={[21, 64]}/><meshStandardMaterial color="#315b69" roughness={.8}/></mesh>
    <mesh position={[0, -.28, 0]} receiveShadow castShadow><cylinderGeometry args={[17.5, 15.8, .9, 64, 1]}/><meshStandardMaterial color="#4c7069" flatShading/></mesh>
    <mesh position={[0, -.72, 0]} castShadow><cylinderGeometry args={[15.8, 13.9, .48, 48, 1]}/><meshStandardMaterial color="#425d60" flatShading roughness={1}/></mesh>
    <mesh position={[0, -.94, 0]} castShadow><cylinderGeometry args={[13.9, 11.8, .42, 40, 1]}/><meshStandardMaterial color="#344d58" flatShading roughness={1}/></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, .212, 0]}><ringGeometry args={[14.9, 15.25, 64]}/><meshBasicMaterial color="#a7bd83" transparent opacity={.45}/></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, .19, 0]} receiveShadow><circleGeometry args={[17.5, 64]}/><meshStandardMaterial color="#789d7b" flatShading roughness={1}/></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, .205, 0]}><ringGeometry args={[16.7, 17.5, 64]}/><meshStandardMaterial color="#b9a17a" roughness={1}/></mesh>
    <mesh><tubeGeometry args={[path, 80, .24, 8, false]}/><meshStandardMaterial color="#c4b18a" roughness={1}/></mesh>
    {Array.from({ length: 28 }, (_, index) => {
      const angle = (index / 28) * Math.PI * 2;
      const radius = 15.7 + (index % 3) * .35;
      return <mesh key={index} position={[Math.cos(angle) * radius, .45, Math.sin(angle) * radius]} rotation={[0, angle, 0]} castShadow>
        <dodecahedronGeometry args={[.42 + (index % 4) * .09, 0]}/><meshStandardMaterial color={index % 2 ? '#718078' : '#8b8b72'} flatShading/>
      </mesh>;
    })}
    {Array.from({ length: 24 }, (_, index) => {
      const angle = index * 2.39996 + .17;
      const radius = 4.8 + (index % 7) * 1.55;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const landmarkZones = [[-6, -5], [0, -9], [6, -5], [-8, 2], [8, 2], [-5, 8], [5, 8], [1, 13]];
      const nearLandmark = landmarkZones.some(([lx, lz]) => Math.hypot(x - lx, z - lz) < 2.8);
      const nearPath = Math.abs(x) < 1.7 && z > -7.5 && z < 7.5;
      if (nearLandmark || nearPath) return null;
      return <GroundPatch key={index} position={[x, .207, z]} scale={.75 + (index % 4) * .32} tint={index}/>;
    })}
    {Array.from({ length: 58 }, (_, index) => {
      const angle = index * 2.39996 + .4;
      const radius = 3.8 + (index % 9) * 1.18;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const landmarkZones = [[-6, -5], [0, -9], [6, -5], [-8, 2], [8, 2], [-5, 8], [5, 8], [1, 13]];
      const nearLandmark = landmarkZones.some(([lx, lz]) => Math.hypot(x - lx, z - lz) < 2.5);
      const nearPath = Math.abs(x) < 1.45 && z > -7.5 && z < 7.5;
      if (nearLandmark || nearPath) return null;
      return <GrassTuft key={index} position={[x, .2, z]} scale={.65 + (index % 4) * .12} tint={index}/>;
    })}
    {Array.from({ length: 15 }, (_, index) => {
      const angle = index * 2.4 + .8;
      const radius = 6.2 + (index % 5) * 1.55;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const landmarkZones = [[-6, -5], [0, -9], [6, -5], [-8, 2], [8, 2], [-5, 8], [5, 8], [1, 13]];
      if (landmarkZones.some(([lx, lz]) => Math.hypot(x - lx, z - lz) < 3)) return null;
      return <FlowerPatch key={index} position={[x, .2, z]} tint={index}/>;
    })}
  </>;
}

export default function World({ onSelect, mobileVector, started, paused }) {
  return <>
    <color attach="background" args={['#9dbbd0']}/>
    <fog attach="fog" args={['#9dbbd0', 20, 48]}/>
    <ambientLight intensity={1.05}/>
    <hemisphereLight args={['#e6f4ff', '#59745e', .8]}/>
    <directionalLight position={[7, 14, 6]} intensity={2.1} castShadow shadow-mapSize={[2048, 2048]}/>
    <directionalLight position={[-9, 7, -8]} intensity={.42} color="#d6e9ff"/>
    <Island/>
    {/* Water spills over the floating island's rim, with mossy rock outcrops below */}
    {Array.from({ length: 8 }, (_, index) => {
      const angle = (index / 8) * Math.PI * 2 + .22;
      const radius = 16.55 + (index % 2) * .35;
      const position = [Math.sin(angle) * radius, -1.18, Math.cos(angle) * radius];
      return <CliffCascade key={index} position={position} rotation={angle} tint={index}/>;
    })}
    {Array.from({ length: 14 }, (_, index) => {
      const angle = (index / 14) * Math.PI * 2 + .1;
      const radius = 15.8 + (index % 3) * .5;
      const position = [Math.sin(angle) * radius, -1.12 - (index % 2) * .22, Math.cos(angle) * radius];
      return <CliffBoulder key={index} position={position} scale={.48 + (index % 3) * .12} tint={index}/>;
    })}
    {Array.from({ length: 18 }, (_, index) => {
      const angle = (index / 18) * Math.PI * 2 + .12;
      const radius = 15.1 + (index % 3) * .75;
      const y = -1.05 - (index % 4) * .48;
      const position = [Math.cos(angle) * radius, y, Math.sin(angle) * radius];
      return <FloatingShard key={index} position={position} scale={.42 + (index % 3) * .17} tint={index}/>;
    })}
    {[
      [22, -2.8, -15], [-22, -3.2, -11], [25, -3.8, 10],
      [-24, -2.6, 14], [1, -4.2, -27], [-3, -3.5, 27],
      [18, -4.6, 23], [-18, -4.1, -24],
    ].map((position, index) => (
      <CloudBank key={index} position={position} scale={1.7 + (index % 3) * .42} tint={index}/>
    ))}
    {Array.from({ length: 22 }, (_, index) => {
      const angle = (index / 22) * Math.PI * 2 + .15;
      const radius = 11 + (index % 3) * .8;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const landmarkZones = [[-6, -5], [0, -9], [6, -5], [-8, 2], [8, 2], [-5, 8], [5, 8], [1, 13]];
      if (landmarkZones.some(([lx, lz]) => Math.hypot(x - lx, z - lz) < 2.7)) return null;
      return <Tree key={index} position={[x, .2, z]} scale={.7 + (index % 4) * .13} tint={index}/>
    })}
    <Portal/>
    <PathBeacon position={[-.95, .2, 4.4]} color="#e6c17d"/>
    <PathBeacon position={[.85, .2, 2.15]} color="#9bd9d2"/>
    <PathBeacon position={[-1.6, .2, -.65]} color="#e6c17d"/>
    <PathBeacon position={[-2.15, .2, -3.55]} color="#9bd9d2"/>
    <PathBeacon position={[-1.15, .2, -6.15]} color="#e6c17d"/>
    <Landmark position={[-6, .2, -5]} color="#e4a34c" title="ABOUT" onSelect={onSelect}/>
    <Landmark position={[0, .2, -9]} color="#6c8fe8" title="EXPERIENCE" onSelect={onSelect} shape="sphere"/>
    <Landmark position={[6, .2, -5]} color="#55b9a0" title="SKILLS" onSelect={onSelect}/>
    <Landmark position={[-8, .2, 2]} color="#ad82d9" title="PROJECTS" onSelect={onSelect} shape="sphere"/>
    <Landmark position={[8, .2, 2]} color="#dc7e75" title="TROPHIES" onSelect={onSelect}/>
    <Landmark position={[-5, .2, 8]} color="#d5b96c" title="BOOKS" onSelect={onSelect} shape="sphere"/>
    <Landmark position={[5, .2, 8]} color="#6db4c4" title="DEV LOG" onSelect={onSelect}/>
    <Landmark position={[1, .2, 13]} color="#d98b70" title="CONTACT" onSelect={onSelect}/>
    <Player mobileVector={mobileVector} started={started} paused={paused}/>
    <Sparkles count={115} scale={[34, 10, 34]} size={2} speed={.25} opacity={.45} color="#ffffff"/>
  </>;
}
