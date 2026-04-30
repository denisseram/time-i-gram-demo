import React, { useState } from 'react';
import GoslingDemo from './GoslingDemo';

interface Example {
  id: string;
  title: string;
  label: string;
  description: string;
  spec: any;
}

interface ExampleSwitcherProps {
  examples: Example[];
}

export default function ExampleSwitcher({ examples }: ExampleSwitcherProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeExample = examples[activeIndex];

  return (
    <div className="example-layout">
      <div className="example-list">
        {examples.map((example, index) => (
          <button
            key={example.id}
            className={`example-button ${index === activeIndex ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveIndex(index)}
          >
            <span>{example.title}</span>
            <small>{example.label}</small>
          </button>
        ))}
      </div>

      <div className="example-preview">
        <article className="example-panel active">
          <div className="example-panel-header">
            <p className="panel-label">{activeExample.label}</p>
            <h3>{activeExample.title}</h3>
            <p>{activeExample.description}</p>
          </div>

          <div className="example-vis">
            <GoslingDemo
              key={activeExample.id}
              spec={activeExample.spec}
            />
          </div>
        </article>
      </div>
    </div>
  );
}