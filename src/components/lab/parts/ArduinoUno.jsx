import React from 'react';

export default function ArduinoUno(props) {
    return (
        <group {...props}>
            <mesh position={[0, 0.1, 0]}>
                <boxGeometry args={[2, 0.2, 3]} />
                <meshStandardMaterial color="#00979C" />
            </mesh>
            {/* USB Port */}
            <mesh position={[-0.5, 0.2, -1.4]}>
                <boxGeometry args={[0.5, 0.3, 0.5]} />
                <meshStandardMaterial color="#888" />
            </mesh>
        </group>
    );
}
