import React, { useEffect, useRef, useState } from 'react';
import { BrainStructure, CameraPreset, HemisphereMode } from '../../types/brain';

interface BrainCanvasProps {
  selectedStructure: BrainStructure | null;
  hemisphereMode: HemisphereMode;
  cameraPreset: CameraPreset;
  transparencyMode: boolean;
  autoRotate: boolean;
  onSelectStructureId: (id: string) => void;
  onHoverStructure: (structure: BrainStructure | null) => void;
  onUserInteracted?: () => void;
}

export const BrainCanvas: React.FC<BrainCanvasProps> = ({
  selectedStructure,
  hemisphereMode,
  cameraPreset,
  transparencyMode,
  autoRotate,
  onSelectStructureId,
  onHoverStructure,
  onUserInteracted,
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const isFirstMount = useRef(true);

  // Sync selectedStructure from React state into the BrainFacts 3D scene
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    if (!iframeRef.current || !iframeRef.current.contentWindow) return;
    try {
      if (selectedStructure) {
        const targetId = selectedStructure.meshId || selectedStructure.id;
        iframeRef.current.contentWindow.postMessage(
          {
            type: 'SELECT_STRUCTURE',
            structureId: targetId,
          },
          '*'
        );
      } else {
        iframeRef.current.contentWindow.postMessage(
          {
            type: 'RESET_VIEW',
          },
          '*'
        );
      }
    } catch (e) {
      console.warn('Could not postMessage to brainfacts iframe:', e);
    }
  }, [selectedStructure]);

  // Sync hemisphere toggle
  useEffect(() => {
    if (!iframeRef.current || !iframeRef.current.contentWindow) return;
    try {
      iframeRef.current.contentWindow.postMessage(
        {
          type: 'SET_HEMISPHERE',
          hemisphere: hemisphereMode,
        },
        '*'
      );
    } catch (e) {
      console.warn('Could not postMessage hemisphere mode:', e);
    }
  }, [hemisphereMode]);

  // Sync camera angle preset (lateral, frontal, superior, inferior, posterior, default)
  useEffect(() => {
    if (!iframeRef.current || !iframeRef.current.contentWindow) return;
    try {
      iframeRef.current.contentWindow.postMessage(
        {
          type: 'SET_PRESET',
          preset: cameraPreset,
        },
        '*'
      );
    } catch (e) {
      console.warn('Could not postMessage camera preset:', e);
    }
  }, [cameraPreset]);

  // Sync structure isolation / transparency mode
  useEffect(() => {
    if (!iframeRef.current || !iframeRef.current.contentWindow) return;
    try {
      iframeRef.current.contentWindow.postMessage(
        {
          type: 'SET_TRANSPARENCY',
          transparency: transparencyMode,
        },
        '*'
      );
    } catch (e) {
      console.warn('Could not postMessage transparency:', e);
    }
  }, [transparencyMode]);

  // Sync autoRotate
  useEffect(() => {
    if (!iframeRef.current || !iframeRef.current.contentWindow) return;
    try {
      iframeRef.current.contentWindow.postMessage(
        {
          type: 'SET_AUTOROTATE',
          autoRotate,
        },
        '*'
      );
    } catch (e) {
      console.warn('Could not postMessage autoRotate:', e);
    }
  }, [autoRotate]);

  // Listen for structure selection events triggered directly inside the 3D brain
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'BRAIN_STRUCTURE_SELECTED' && event.data.structureId) {
        onSelectStructureId(event.data.structureId);
        if (onUserInteracted) {
          onUserInteracted();
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onSelectStructureId, onUserInteracted]);

  return (
    <div className="relative w-full h-full min-h-[560px] bg-white overflow-hidden rounded-3xl select-none">
      {/* Loading state indicator */}
      {!isLoaded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white bg-opacity-80 backdrop-blur-sm transition-opacity duration-500">
          <div className="w-8 h-8 rounded-full border-2 border-[#171717] border-t-transparent animate-spin mb-3" />
          <span className="text-xs uppercase tracking-widest text-[#747C89] font-medium">
            Initializing High-Definition Neuroanatomy Specimen...
          </span>
        </div>
      )}

      {/* Embedded authentic BrainFacts.org 3D subdivision renderer */}
      <iframe
        ref={iframeRef}
        src="/brainfacts.html#intro=false&focus=Brain-cerebral_hemisphere-right&zoom=true"
        className="w-full h-full border-0 rounded-3xl"
        title="BrainFacts Authentic 3D Neuroanatomy Specimen"
        onLoad={() => setIsLoaded(true)}
        allow="accelerometer; autoplay; camera"
      />
    </div>
  );
};
