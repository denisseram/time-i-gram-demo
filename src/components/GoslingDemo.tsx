import React, { useEffect, useRef } from 'react';

interface TimeIGramSpec {
  [key: string]: any;
}

interface GoslingDemoProps {
  spec: TimeIGramSpec;
  title?: string;
  description?: string;
}

function dateToUnixSeconds(dateString: string) {
  return Math.floor(new Date(`${dateString}T00:00:00`).getTime() / 1000);
}

function applyInitialDomain(spec: TimeIGramSpec): TimeIGramSpec {
  const initialDomain = spec._initialDomain;

  if (!initialDomain?.start || !initialDomain?.end) {
    return spec;
  }

  const start = dateToUnixSeconds(initialDomain.start);
  const end = dateToUnixSeconds(initialDomain.end);

  return {
    ...spec,
    views: spec.views?.map((view: any) => {
      if (view?.x?.type !== 'temporal') {
        return view;
      }

      return {
        ...view,
        xDomain: {
          interval: [start, end]
        }
      };
    })
  };
}

export default function GoslingDemo({ spec, title, description }: GoslingDemoProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadAndRender = async () => {
      if (!containerRef.current) return;

      try {
        const mod = await import(
          'https://unpkg.com/@vanessa_stoiber1999/time-i-gram@0.0.1/dist/index.js'
        );

        const { embed } = mod;

        containerRef.current.innerHTML = '';

        const specWithInitialDomain = applyInitialDomain(spec);

        console.log('Spec sent to time-i-gram:', specWithInitialDomain);

        await embed(containerRef.current, specWithInitialDomain);

        setTimeout(() => {
          if (!containerRef.current) return;

          const target =
            containerRef.current.querySelector('canvas') ||
            containerRef.current.querySelector('svg') ||
            containerRef.current;

          console.log('Double click target:', target);

          const rect = target.getBoundingClientRect();

          const x = rect.left + rect.width * 0.5;
          const y = rect.top + rect.height * 0.5;

          function fire(type: string, detail = 1) {
            const event = new MouseEvent(type, {
              bubbles: true,
              cancelable: true,
              view: window,
              clientX: x,
              clientY: y,
              button: 0,
              detail
            });

            target.dispatchEvent(event);
          }

          fire('mousedown', 1);
          fire('mouseup', 1);
          fire('click', 1);

          fire('mousedown', 2);
          fire('mouseup', 2);
          fire('click', 2);

          fire('dblclick', 2);

          console.log('🔥 Double click fired');
        }, 1200);
      } catch (error) {
        console.error('Failed to load time-i-gram:', error);

        if (containerRef.current) {
          containerRef.current.innerHTML =
            '<p style="color: red;">Failed to load visualization</p>';
        }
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