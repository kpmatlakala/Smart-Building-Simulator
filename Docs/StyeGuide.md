
## 18. TDSA VISUAL IDENTITY AND STYLE GUIDE

Apply the following visual direction throughout the application.

### Colour palette

Primary colours:

- Red          #C8102E
- Deep Red     #8B0000
- White        #FFFFFF
- Black        #101010

Secondary colours:

- Charcoal     #242424
- Dark Grey    #414141
- Silver       #BFC3C7
- Light Grey   #E8E8E8

Accent colours:

- Yellow       #FACC15
- Orange       #F97316
- Gold         #D4AF37

These are initial design tokens. Experiment with variations
within this palette to achieve a cohesive visual identity.

### Design direction

- Industrial
- Technical
- Architectural
- Engineering-oriented
- Professional
- Minimalist
- Immersive
- High contrast
- Precision-based layouts

Draw visual inspiration from industrial control panels,
engineering workstations, SCADA interfaces, building management
systems and professional simulation software.

### Geometry and styling

STRICT REQUIREMENT: NO ROUNDED CORNERS.

- Use border-radius: 0.
- Remove rounded Tailwind utility classes.
- Use rectangular buttons.
- Use square-edged panels.
- Use sharp-cornered modal windows.
- Use straight dividers and structural borders.
- Use rectangular status indicators and progress bars.
- Avoid pill-shaped labels and floating rounded cards.
- Avoid excessive shadows, gradients and glassmorphism.

Circular geometry may be retained where functionally necessary,
such as physical gauges, equipment, wheels and joystick controls.

### Colour application

- Red for primary actions, branding and active selections.
- White for clean surfaces and typography.
- Black and charcoal for immersive interfaces and HUDs.
- Grey and silver for structural elements and secondary surfaces.
- Yellow, orange and gold for highlights, attention and emphasis.

Use accent colours sparingly.

Maintain distinct, accessible equipment status indications.
Do not rely on colour alone to communicate alarms, faults
or successful actions.

### Typography

- Strong sans-serif headings.
- Condensed industrial typography where appropriate.
- Monospaced typography for equipment identifiers,
  telemetry, event logs and technical information.
- Clear hierarchy and disciplined spacing.
- Uppercase section labels where appropriate.

### Environmental branding

Extend the visual identity into the 3D environment through:

- TDSA reception branding.
- Architectural signage.
- Classroom identification.
- Equipment labels.
- Directional markings.
- Technician uniforms.
- Training station interfaces.
- Industrial floor markings.
- Loading screens.

Maintain realistic architectural materials and equipment colours.

### Implementation

Create a centralised design-token system using CSS variables
and the existing Tailwind configuration.

Apply the design system consistently across:

- Homepage
- Welcome screen
- Character selection
- Loading screens
- Simulator HUD
- Pause menu
- Equipment inspection
- Fire alarm simulation
- Event logs
- Mobile controls
- Future LMS interfaces

Replace the existing teal-based visual direction.

The application should feel like a purpose-built industrial
training simulator belonging to The Data Science Academy.
