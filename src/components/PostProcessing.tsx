import React from 'react';
import { EffectComposer, Bloom, DepthOfField, SSAO, ToneMapping, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction, ToneMappingMode } from 'postprocessing';
import { Vector2 } from 'three';

const PostProcessing: React.FC = () => {
  return (
    <EffectComposer enableNormalPass multisampling={4}>
      {/* ACES Filmic Tone Mapping */}
      <ToneMapping
        mode={ToneMappingMode.ACES_FILMIC}
        resolution={256}
        whitePoint={4.0}
        middleGrey={0.6}
        minLuminance={0.01}
        averageLuminance={1.0}
        adaptationRate={1.0}
      />

      {/* Screen Space Ambient Occlusion */}
      <SSAO
        blendFunction={BlendFunction.MULTIPLY}
        samples={16}
        rings={4}
        distanceThreshold={0.4}
        distanceFalloff={0.0}
        rangeThreshold={0.0015}
        rangeFalloff={0.01}
        luminanceInfluence={0.7}
        radius={0.1825}
        bias={0.025}
        worldDistanceThreshold={0.4}
        worldDistanceFalloff={0.0}
        worldProximityThreshold={0.0015}
        worldProximityFalloff={0.01}
      />

      {/* Subtle Bloom */}
      <Bloom
        intensity={0.3}
        luminanceThreshold={0.9}
        luminanceSmoothing={0.4}
        mipmapBlur={true}
        kernelSize={3}
        opacity={0.8}
      />

      {/* Depth of Field for cinematic focus */}
      <DepthOfField
        focusDistance={0.02}
        focalLength={0.05}
        bokehScale={3}
        height={700}
        target={[0, 1, 0]}
      />

      {/* Very subtle chromatic aberration */}
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={new Vector2(0.0005, 0.0005)}
        radialModulation={false}
        modulationOffset={0}
      />
    </EffectComposer>
  );
};

export default PostProcessing;