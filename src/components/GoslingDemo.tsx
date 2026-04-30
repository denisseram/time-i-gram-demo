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
    console.log('[applyInitialDomain] No initial domain found in spec');
    return spec;
  }

  const start = dateToUnixSeconds(initialDomain.start);
  const end = dateToUnixSeconds(initialDomain.end);

  let appliedCount = 0;
  const appliedViewNames: string[] = [];

  function applyToView(view: any, depth: number = 0): any {
    if (!view || typeof view !== 'object') return view;

    // Clone the view to avoid mutating original spec
    let newView: any = { ...view };
    const indent = '  '.repeat(depth);

    // Check if this view has a temporal x channel at the view level
    const hasViewLevelTemporalX = newView.x?.type === 'temporal';
    
    // Check if this view's tracks contain any temporal x channel
    const hasTrackLevelTemporalX = 
      Array.isArray(newView.tracks) && newView.tracks.some((track: any) => 
        track?.x?.type === 'temporal' || 
        (Array.isArray(track?.overlay) && track.overlay.some((overlayTrack: any) => overlayTrack?.x?.type === 'temporal'))
      );

    // If this view or its tracks have temporal x channels, apply xDomain at the view level
    // Only apply if xDomain is not already set
    if ((hasViewLevelTemporalX || hasTrackLevelTemporalX) && !newView.xDomain) {
      newView.xDomain = {
        interval: [start, end]
      };
      appliedCount++;
      const viewName = newView.title || newView.layout || `View@depth${depth}`;
      appliedViewNames.push(viewName);
      console.log(`${indent}✓ Applied xDomain to: ${viewName} (view-level: ${hasViewLevelTemporalX}, track-level: ${hasTrackLevelTemporalX})`);
    } else if (hasViewLevelTemporalX || hasTrackLevelTemporalX) {
      const viewName = newView.title || newView.layout || `View@depth${depth}`;
      console.log(`${indent}⚠ Skipped (already has xDomain): ${viewName}`);
    }

    // If this view contains nested views, recurse into them
    if (Array.isArray(newView.views)) {
      console.log(`${indent}→ Recursing into ${newView.views.length} nested views...`);
      newView.views = newView.views.map((v: any) => applyToView(v, depth + 1));
    }

    return newView;
  }

  console.log(`\n[applyInitialDomain] Starting with domain [${start}, ${end}] from ${initialDomain.start} to ${initialDomain.end}`);
  
  const result = {
    ...spec,
    views: spec.views?.map((v: any) => applyToView(v, 0))
  };

  console.log(
    `[applyInitialDomain] ✓ Applied temporal domain to ${appliedCount} views: [${appliedViewNames.join(', ')}]\n`
  );

  return result;
}

function fireDoubleClick(containerRef: React.RefObject<HTMLDivElement | null>, clickCount: number = 1) {
  if (!containerRef.current) return;

  const target =
    containerRef.current.querySelector('canvas') ||
    containerRef.current.querySelector('svg') ||
    containerRef.current;

  const rect = target.getBoundingClientRect();

  const x = rect.left + rect.width * 0.5;
  const y = rect.top + rect.height * 0.5;

  console.log(
    `🖱️  Double click #${clickCount} fired at coordinates: x=${Math.round(x)}, y=${Math.round(y)}`,
    `(viewport center) on target:`,
    target,
    `Container position: left=${Math.round(rect.left)}, top=${Math.round(rect.top)}, width=${Math.round(rect.width)}, height=${Math.round(rect.height)}`
  );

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
}

export default function GoslingDemo({ spec, title, description }: GoslingDemoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const doubleClickTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const loadAndRender = async () => {
      if (!containerRef.current) return;

      try {
        // The package is loaded from a CDN URL at runtime; TypeScript cannot
        // resolve types for this import. Ignore the type check for this line.
        // @ts-ignore
        const mod = await import(
          'https://unpkg.com/@vanessa_stoiber1999/time-i-gram@0.0.1/dist/index.js'
        );

        const { embed } = mod;

        containerRef.current.innerHTML = '';

        const specWithInitialDomain = applyInitialDomain(spec);

        console.log('Spec sent to time-i-gram:', specWithInitialDomain);

        await embed(containerRef.current, specWithInitialDomain);

        // Clear any pending double-click timers
        if (doubleClickTimeoutRef.current) {
          clearTimeout(doubleClickTimeoutRef.current);
        }

        // OPTION: Disable double-clicks by commenting out this block
        // Toggle this boolean to enable/disable double-clicks
        const ENABLE_DOUBLE_CLICKS = false;

        if (ENABLE_DOUBLE_CLICKS) {
          // Trigger first double-click after 5 seconds (give visualization time to fully load)
          doubleClickTimeoutRef.current = setTimeout(() => {
            fireDoubleClick(containerRef, 1);
            
            // Trigger second double-click after 500ms delay
            setTimeout(() => {
              fireDoubleClick(containerRef, 2);
            }, 500);
          }, 5000);
        }
      } catch (error) {
        console.error('Failed to load time-i-gram:', error);

        if (containerRef.current) {
          containerRef.current.innerHTML =
            '<p style="color: red;">Failed to load visualization</p>';
        }
      }
    };

    loadAndRender();

    // Cleanup: clear timeout if component unmounts
    return () => {
      if (doubleClickTimeoutRef.current) {
        clearTimeout(doubleClickTimeoutRef.current);
      }
    };
  }, [spec]);

  return (
    <div className="gosling-demo-wrapper">
      {title && <h2>{title}</h2>}
      {description && <p className="description">{description}</p>}
      <div ref={containerRef} className="gosling-container" />
    </div>
  );
}