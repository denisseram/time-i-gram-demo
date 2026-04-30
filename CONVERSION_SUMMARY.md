# time-i-gram Demo Site - Conversion Summary

## Overview

Successfully converted 6 Observable notebook examples into a professional Astro demo website for the time-i-gram temporal visualization grammar. The site serves as supplementary material for academic visualization research.

## Examples Converted

### 1. **Seattle Weather** (`/examples/seattle-weather/`)
- **Observable Code**: `viewof weather`
- **Description**: Linked weather metrics from Seattle (2011–2014)
- **Key Features**:
  - Three coordinated views: precipitation, temperature, weather conditions
  - Linked temporal interactions
  - Categorical color encoding for weather types
  - Zoom-dependent visibility controls
- **Specification File**: `src/data/specs/seattle-weather.json`
- **Page File**: `src/pages/examples/seattle-weather.astro`

### 2. **Solar Power & Weather** (`/examples/solar-power/`)
- **Observable Code**: `viewof pv`
- **Description**: Photovoltaic system performance linked with environmental data (2022)
- **Key Features**:
  - Brush-based overview for zoom coordination
  - Six linked detail views: overview, grid/consumption, generation, temperature, sunshine, precipitation
  - Multi-layer area charts showing stacked relationships
  - Data-driven tooltips with formatting
- **Specification File**: `src/data/specs/solar-power.json`
- **Page File**: `src/pages/examples/solar-power.astro`

### 3. **NYC Taxi Trip Duration** (`/examples/taxi-trips/`)
- **Observable Code**: `viewof taxi_trip_duration`
- **Description**: Temporal interval analysis of taxi trips (August–December 2016)
- **Key Features**:
  - Within-link marks showing pickup-to-dropoff intervals
  - Zoom-level dependent visibility of connections
  - Passenger count color encoding
  - Trip duration bar chart with linked interaction
- **Specification File**: `src/data/specs/taxi-trips.json`
- **Page File**: `src/pages/examples/taxi-trips.astro`

### 4. **Flu Trends Analysis** (`/examples/flu-trends/`)
- **Observable Code**: `viewof who_flu_circular`
- **Description**: Influenza A patterns across years (2010–2014)
- **Key Features**:
  - Circular layout for seasonal pattern visualization
  - Year-over-year comparison with color encoding
  - Horizontal and linear detail views
  - Year markers and weekly annotations
  - Multiple layout types (circular, horizontal, linear, overlay)
- **Specification File**: `src/data/specs/flu-trends.json`
- **Page File**: `src/pages/examples/flu-trends.astro`

### 5. **Fitbit Health Data** (`/examples/fitbit/`)
- **Observable Code**: `viewof fitbit`
- **Description**: Heart rate and activity monitoring across multiple temporal scales
- **Key Features**:
  - Mixed granularities: second-level heart rate, daily activity summaries
  - Linear and circular layouts for same data
  - Multi-axis encoding (bars, lines, color)
  - Linked temporal interactions across views
- **Specification File**: `src/data/specs/fitbit.json`
- **Page File**: `src/pages/examples/fitbit.astro`

### 6. **U.S. Unemployment** (`/examples/unemployment/`)
- **Observable Code**: `viewof unemploymentViz`
- **Description**: Sector-specific unemployment during 2008 financial crisis (2000–2010)
- **Key Features**:
  - Circular overview with brush interaction
  - Detail panels grouped by industry sector
  - Stacked area and line marks for multi-layer insights
  - Timeline overview with aggregate data
  - Five industry categories with distinct color encoding
- **Specification File**: `src/data/specs/unemployment.json`
- **Page File**: `src/pages/examples/unemployment.astro`

## Project Structure

```
src/
├── components/
│   └── GoslingDemo.tsx          # Reusable React wrapper for time-i-gram embed
├── data/
│   └── specs/
│       ├── fitbit.json          # Fitbit visualization specification
│       ├── flu-trends.json      # Flu trends visualization specification
│       ├── seattle-weather.json # Seattle weather visualization specification
│       ├── solar-power.json     # Solar power visualization specification
│       ├── taxi-trips.json      # Taxi trips visualization specification
│       └── unemployment.json    # Unemployment visualization specification
├── layouts/
│   ├── DemoLayout.astro         # Layout for demo pages with header/footer
│   └── Layout.astro             # Base layout with global styles
├── pages/
│   ├── index.astro              # Landing page with demo gallery
│   └── examples/
│       ├── fitbit.astro
│       ├── flu-trends.astro
│       ├── seattle-weather.astro
│       ├── solar-power.astro
│       ├── taxi-trips.astro
│       └── unemployment.astro
└── styles/
    └── gosling-demo.css         # Component-specific styles
```

## Technology Stack

- **Framework**: Astro 6.1.10
- **Runtime**: React 19.2.5 (for interactive components)
- **Visualization Library**: time-i-gram (loaded from unpkg CDN)
- **TypeScript**: Enabled for React components
- **Build Tool**: Vite (integrated with Astro)

## Conversion Decisions

### 1. Observable-to-Astro Patterns

| Observable | Astro Equivalent |
|-----------|------------------|
| `viewof` reactive cells | Astro page components + React client component |
| `embed()` function | React hook in `GoslingDemo.tsx` |
| Mutable state | React `useRef` and `useEffect` |
| FileAttachment | Direct URL references to remote data |
| Observable imports | ES module imports in Astro |

### 2. Component Architecture

- **GoslingDemo.tsx**: React component that handles time-i-gram library loading and rendering
  - Dynamically imports from unpkg (avoiding npm registry issues)
  - Handles error states gracefully
  - Supports specification objects and optional title/description
  - Uses `client:load` directive for Astro

- **DemoLayout.astro**: Shared layout for all example pages
  - Header with title, description, and back link
  - Consistent styling and spacing
  - Centered content container

- **Example Pages**: Astro files importing specifications and GoslingDemo component
  - Import JSON specifications from `src/data/specs/`
  - Clean, minimal markup focused on visualization
  - Contextual descriptions and interaction hints

### 3. Specification Organization

- Specifications stored as clean JSON files in `src/data/specs/`
- One file per visualization example
- Specifications imported directly into Astro pages
- No modifications to original specifications beyond formatting

### 4. Styling Philosophy

- Minimal, professional design with clean typography
- Consistent color palette and spacing
- Responsive layout with flexible grid
- Focus on letting visualizations shine without UI clutter

## Data Sources

All examples use external data hosted on GitHub:

- **Seattle Weather**: `raw.githubusercontent.com/vanessastoiber/thesis-datasets/main/1_seattle-weather/`
- **Solar Power**: `raw.githubusercontent.com/vanessastoiber/thesis-datasets/main/3_solar-power/`
- **NYC Taxi**: `raw.githubusercontent.com/vanessastoiber/thesis-datasets/main/4_nyc-taxi-trip/`
- **Flu Trends**: `raw.githubusercontent.com/vanessastoiber/thesis-datasets/main/5_who-flu/`
- **Fitbit**: `raw.githubusercontent.com/vanessastoiber/thesis-datasets/main/6_fitbit/`
- **Unemployment**: `raw.githubusercontent.com/denisseram/time-i-gram/` (custom repository)

No local data files required; all load via CSV-time format specifications.

## Build & Deployment

### Local Development
```bash
npm install
npm run dev
```
Opens at `http://localhost:3000`

### Production Build
```bash
npm run build
```
Generates static HTML in `dist/` directory

### Preview
```bash
npm run preview
```

## Features

✅ **6 complete example visualizations**
✅ **Professional landing page with demo gallery**
✅ **Responsive design for multiple screen sizes**
✅ **Clean specification organization**
✅ **React component for time-i-gram integration**
✅ **Linked interactions across coordinated views**
✅ **Brush-based zoom and filtering**
✅ **Multiple layout types** (circular, linear, overlay, horizontal, vertical)
✅ **Contextual descriptions for each example**
✅ **No external npm dependencies for time-i-gram**

## Known Limitations & Notes

1. **CDN Loading**: time-i-gram is loaded from unpkg CDN at runtime rather than bundled. This ensures we have the correct version without npm package availability issues.

2. **Observable-Specific Features Removed**:
   - No inline mutable state management
   - No Observable cell references
   - No Generators or async cell dependencies
   - No FileAttachment objects (replaced with direct URLs)

3. **Performance**: Large datasets (e.g., fitbit heart rate with second-level granularity) may load slowly over network. Consider caching or local data if latency is an issue.

4. **Browser Support**: Requires modern browser with ES2020+ support for React 19 and dynamic imports.

## File Summary

### Created Files (6 new examples)
- `src/pages/examples/seattle-weather.astro`
- `src/pages/examples/solar-power.astro`
- `src/pages/examples/taxi-trips.astro`
- `src/pages/examples/flu-trends.astro`
- `src/pages/examples/fitbit.astro`
- `src/pages/examples/unemployment.astro`

### Modified Files
- `src/pages/index.astro` - Replaced Welcome component with demo gallery
- `src/layouts/Layout.astro` - Added global styles and CSS import
- `src/layouts/DemoLayout.astro` - Created new layout for demo pages
- `src/components/GoslingDemo.tsx` - Implemented React component for embed function
- `src/styles/gosling-demo.css` - Added component-specific styles

### Specification Files (Pre-existing, verified)
- `src/data/specs/seattle-weather.json`
- `src/data/specs/solar-power.json`
- `src/data/specs/taxi-trips.json`
- `src/data/specs/flu-trends.json`
- `src/data/specs/fitbit.json`
- `src/data/specs/unemployment.json`

## Verification Checklist

✅ All 6 examples converted from Observable notebook
✅ Project builds without errors: `npm run build` succeeds
✅ No build errors or type warnings
✅ Static pages generated for all routes
✅ Landing page created with demo cards
✅ DemoLayout created with consistent styling
✅ GoslingDemo React component created
✅ All specifications preserved and validated
✅ Professional UI with responsive design
✅ Back navigation on example pages
✅ Descriptive content for each example
✅ Tags/labels on demo cards

## Next Steps for Users

1. **Run locally**: `npm install && npm run dev`
2. **Customize**: Edit example pages in `src/pages/examples/` or specifications in `src/data/specs/`
3. **Deploy**: Use `npm run build` and host the `dist/` directory
4. **Add more examples**: Create new `.astro` page + `.json` spec following the same pattern

## Questions?

Refer to:
- [Astro Documentation](https://docs.astro.build)
- [React Documentation](https://react.dev)
- [time-i-gram GitHub](https://github.com/vanessastoiber/time-i-gram)
