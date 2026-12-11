import {Canvas,useFrame} from '@react-three/fiber'
import {useMemo,useRef} from 'react'
import * as THREE from 'three'

const still=matchMedia('(prefers-reduced-motion: reduce)').matches
const small=innerWidth<700

function Dust({scroll}){
  const ref=useRef(),N=small?900:2600
  const [pos,drift,orb]=useMemo(()=>{
    const d=new Float32Array(N*3),o=new Float32Array(N*3)
    for(let i=0;i<N;i++){
      d.set([(Math.random()-.5)*30,(Math.random()-.5)*18,(Math.random()-.5)*20],i*3)
      const y=1-2*i/N,r=Math.sqrt(1-y*y),a=i*2.39996,k=3+Math.sin(y*9+a)*.35
      o.set([Math.cos(a)*r*k,y*k,Math.sin(a)*r*k],i*3)
    }
    return [d.slice(),d,o]
  },[N])
  useFrame(({clock})=>{
    // gather into a neural form while the archive is on screen
    const m=scroll.current.neural,p=ref.current.geometry.attributes.position
    for(let i=0;i<N*3;i++)p.array[i]=THREE.MathUtils.lerp(drift[i],orb[i],m)
    p.needsUpdate=true
    if(!still)ref.current.rotation.y=clock.elapsedTime*.025
  })
  return <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" count={N} array={pos} itemSize={3}/></bufferGeometry>
    <pointsMaterial size={.025} color="#d8cfb8" transparent opacity={.7} depthWrite={false}/></points>
}

function Monolith({scroll}){
  const g=useRef(),ring=useRef(),slabs=useRef([])
  useFrame(({camera,clock,pointer})=>{
    const {all:s,neural}=scroll.current,t=still?0:clock.elapsedTime
    slabs.current.forEach((m,i)=>{
      m.position.x=(i-2)*(.62+s*1.6)
      m.position.y=Math.sin(t*.3+i)*.12+(i%2?1:-1)*s*1.4
      m.rotation.y=s*(i-2)*.5
    })
    g.current.position.x=small?0:2.8
    g.current.scale.setScalar((small?.65:1)*(1-neural))
    ring.current.rotation.x=1.25+s*2
    camera.position.lerp({x:pointer.x*.4,y:pointer.y*.3,z:9-Math.sin(s*Math.PI)*2},.04)
    camera.lookAt(0,0,0)
  })
  return <group ref={g}>
    {[3.6,4.8,6,4.4,3].map((h,i)=><mesh key={i} ref={el=>el&&(slabs.current[i]=el)} castShadow receiveShadow>
      <boxGeometry args={[.55,h,1.1]}/><meshStandardMaterial color="#25241f" metalness={.85} roughness={.32}/></mesh>)}
    <mesh ref={ring}><torusGeometry args={[3,.018,8,140]}/><meshStandardMaterial color="#a88d57" metalness={1} roughness={.25}/></mesh>
    <mesh position={[0,0,-1.5]}><coneGeometry args={[2.6,12,48,1,true]}/>
      <meshBasicMaterial color="#eee7d8" transparent opacity={.025} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending}/></mesh>
  </group>
}

export default function Scene({scroll}){
  return <Canvas shadows={!small} dpr={[1,1.5]} camera={{position:[0,0,9],fov:48}}>
    <color attach="background" args={['#050505']}/><fog attach="fog" args={['#050505',8,18]}/>
    <ambientLight intensity={.25}/>
    <spotLight position={[2,8,4]} angle={.5} penumbra={1} intensity={180} color="#fff0cf" castShadow/>
    <directionalLight position={[-6,1,-3]} intensity={1.4} color="#aeb4bd"/>
    <Monolith scroll={scroll}/><Dust scroll={scroll}/>
  </Canvas>
}
