import React from 'react';

export default function Breadboard(props) {
    return (
        <group {...props}>
            <mesh position={[0, 0.1, 0]}>
                <boxGeometry args={[5, 0.2, 2]} />
                <meshStandardMaterial color="#f5f5f5" />
            </mesh>
        </group>
    );
}
