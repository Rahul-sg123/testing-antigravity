import React from 'react';
import { useStore } from '../../store';
import { v4 as uuidv4 } from 'uuid';

const COMPONENTS = [
    { type: 'ARDUINO_UNO', name: 'Arduino Uno' },
    { type: 'BREADBOARD', name: 'Breadboard' },
    { type: 'LED', name: 'LED' },
    { type: 'RESISTOR', name: 'Resistor' },
];

export default function ComponentLibrary() {
    const addComponent = useStore((state) => state.addComponent);

    const handleAddComponent = (type) => {
        addComponent({
            id: uuidv4(),
            type,
            position: [0, 0, 0],
            rotation: [0, 0, 0],
        });
    };

    return (
        <div className="absolute top-4 left-4 bg-gray-800 p-4 rounded shadow-lg text-white z-10">
            <h2 className="text-xl font-bold mb-4">Components</h2>
            <div className="grid grid-cols-2 gap-2">
                {COMPONENTS.map((comp) => (
                    <button
                        key={comp.type}
                        onClick={() => handleAddComponent(comp.type)}
                        className="bg-blue-600 hover:bg-blue-500 px-3 py-2 rounded text-sm"
                    >
                        {comp.name}
                    </button>
                ))}
            </div>
        </div>
    );
}
