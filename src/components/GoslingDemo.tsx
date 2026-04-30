import React, { useEffect, useRef } from 'react';

interface TimeIGramSpec {
  [key: string]: any;
}

interface GoslingDemoProps {
  spec: TimeIGramSpec;
  title?: string;
  description?: string;
}

export default function GoslingDemo({ spec, title, description }: GoslingDemoProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadAndRender = async () => {
      if (!containerRef.current) return;

      try {
        const mod = await import('https://unpkg.com/@vanessa_stoiber1999/time-i-gram@0.0.1/dist/index.js');
        const { embed } = mod;

        // Clear previous content
        containerRef.current.innerHTML = '';

        // Render the visualization WITHOUT modifying the spec
        // Use the xDomain that's already in the spec (full data range)
        await embed(containerRef.current, spec);
      } catch (error) {
        console.error('Failed to load time-i-gram:', error);
        containerRef.current.innerHTML = '<p style="color: red;">Failed to load visualization</p>';
      }
    };

    loadAndRender();
  }, [spec]);

  return (
    <div className="gosling-demo-wrapper">
      {title && <h2>{title}</h2>}
      {description && <p className="description">{description}</p>}
      <div ref={containerRef} className="gosling-container" />
    </div>
  );
}
