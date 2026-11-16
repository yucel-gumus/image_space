import React from 'react';
import { Canvas } from '@react-three/fiber';
import SceneContent from '../SceneContent';
import { setTargetImage } from '../../../store/actions';
import { CAMERA } from '../../../utils/constants';

const PhotoViz: React.FC = () => {
    const handlePointerMissed = () => {
        setTargetImage(null);
    };

    return (
        <Canvas
            className="photo-viz"
            camera={{
                position: [...CAMERA.INITIAL_POSITION],
                near: CAMERA.NEAR,
                far: CAMERA.FAR,
            }}
            onPointerMissed={handlePointerMissed}
            // İpek Küllü Arduvaz canvas (#EDF3EE) — 3D photo sphere floats inside mist green
            style={{ background: 'transparent' }}
            gl={{
                antialias: true,
                alpha: true,
                powerPreference: 'high-performance',
            }}
        >
            <color attach="background" args={['#EDF3EE']} />
            <fog attach="fog" args={['#EDF3EE', 420, 1400]} />
            <SceneContent />
        </Canvas>
    );
};

export default PhotoViz;
