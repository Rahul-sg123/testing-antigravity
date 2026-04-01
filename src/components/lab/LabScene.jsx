import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import { useStore } from '../../store';
import ComponentLibrary from './ComponentLibrary';
import ArduinoUno from './parts/ArduinoUno';
import Breadboard from './parts/Breadboard';

const COMPONENT_MAP = {
    ARDUINO_UNO: ArduinoUno,
    BREADBOARD: Breadboard,
    LED: (props) => <mesh {...props}><boxGeometry args={[0.5, 0.5, 0.5]} /><meshStandardMaterial color="red" /></mesh>,
    RESISTOR: (props) => <mesh {...props}><cylinderGeometry args={[0.1, 0.1, 1]} /><meshStandardMaterial color="beige" /></mesh>,
};

export default function LabScene() {
    const components = useStore((state) => state.components);

    return (
        <div className="w-full h-screen bg-gray-900 relative">
            <ComponentLibrary />
            <Canvas camera={{ position: [10, 10, 10], fov: 50 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <Grid infiniteGrid fadeDistance={50} sectionColor="#4a5568" cellColor="#2d3748" />
                <OrbitControls makeDefault />
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
                    <planeGeometry args={[100, 100]} />
                    <meshStandardMaterial color="#1a202c" />
                </mesh>
                {components.map((comp) => {
                    const Component = COMPONENT_MAP[comp.type];
                    return Component ? <Component key={comp.id} position={comp.position} rotation={comp.rotation} /> : null;
                })}
            </Canvas>
        </div>
    );
}
