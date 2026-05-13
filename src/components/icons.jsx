// All SVG icons inline — currentColor adapts to theme

export function IconSun() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

export function IconMoon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export function IconChevronDown() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export function IconCRM() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 3C8.82 3 3 8.82 3 16s5.82 13 13 13 13-5.82 13-13S23.18 3 16 3z" />
      <path d="M16 10v6l4 2" />
      <circle cx="10" cy="10" r="2" />
      <circle cx="22" cy="10" r="2" />
      <path d="M10 12v4c0 3.31 2.69 6 6 6s6-2.69 6-6v-4" />
    </svg>
  );
}

export function IconSupply() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="8" width="12" height="16" rx="1" />
      <path d="M14 12h6l6 6v6H14V12z" />
      <circle cx="7" cy="26" r="2" />
      <circle cx="22" cy="26" r="2" />
    </svg>
  );
}

export function IconAccounting() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="4" width="24" height="24" rx="2" />
      <path d="M10 12h12M10 16h8M10 20h10" />
      <path d="M20 8v4" />
    </svg>
  );
}

export function IconHR() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="16" cy="10" r="4" />
      <path d="M8 28v-2a8 8 0 0 1 16 0v2" />
      <path d="M22 16l2 2-4 4" />
    </svg>
  );
}

export function IconMRP() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="16" cy="16" r="4" />
      <path d="M16 4v4M16 24v4M4 16h4M24 16h4M7.76 7.76l2.83 2.83M21.41 21.41l2.83 2.83M7.76 24.24l2.83-2.83M21.41 10.59l2.83-2.83" />
    </svg>
  );
}

// ============================================================
// DIAGRAM: Odoo Architecture (Section 2)
// ============================================================
export function DiagramArchitecture() {
  return (
    <svg
      viewBox="0 0 640 380"
      className="diagram__svg"
      role="img"
      aria-label="Diagrama de arquitectura Odoo: núcleo Python+PostgreSQL con módulos satelitales"
    >
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="currentColor" opacity="0.4" />
        </marker>
      </defs>

      {/* Core */}
      <rect x="220" y="140" width="200" height="100" rx="16" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
      <rect x="232" y="152" width="176" height="76" rx="10" fill="currentColor" fillOpacity="0.06" />
      <text x="320" y="182" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="600" opacity="0.9">Odoo Core</text>
      <text x="320" y="200" textAnchor="middle" fill="currentColor" fontSize="11" opacity="0.5">Python · ORM</text>
      <text x="320" y="218" textAnchor="middle" fill="currentColor" fontSize="11" opacity="0.5">PostgreSQL · pgvector</text>

      {/* Satellite modules */}
      {[
        { x: 40,  y: 60,  label: 'CRM' },
        { x: 40,  y: 160, label: 'Ventas' },
        { x: 40,  y: 260, label: 'Inventario' },
        { x: 540, y: 60,  label: 'Contabilidad' },
        { x: 540, y: 160, label: 'RRHH' },
        { x: 540, y: 260, label: 'Fabricación' },
        { x: 220, y: 20,  label: 'Studio' },
        { x: 420, y: 20,  label: 'IA / Claude' },
        { x: 220, y: 320, label: 'e-Commerce' },
        { x: 420, y: 320, label: 'MCP Server' },
      ].map(({ x, y, label }) => (
        <g key={label}>
          <rect x={x} y={y} width={100} height={36} rx="8" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
          <text x={x + 50} y={y + 23} textAnchor="middle" fill="currentColor" fontSize="11" opacity="0.75">{label}</text>
        </g>
      ))}

      {/* Connectors (simplified) */}
      {[
        [140, 78], [140, 178], [140, 278],
        [220, 38], [320, 38],
        [540, 78], [540, 178], [540, 278],
        [220, 338], [320, 338],
      ].map(([ex, ey], i) => {
        const tx = ex < 220 ? 220 : ex > 420 ? 420 : ex < 320 ? 270 : 370;
        const ty = ey < 140 ? 155 : ey > 240 ? 225 : 190;
        return (
          <line
            key={i}
            x1={ex} y1={ey}
            x2={tx} y2={ty}
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1"
            markerEnd="url(#arrow)"
          />
        );
      })}
    </svg>
  );
}

// ============================================================
// DIAGRAM: Odoo 19 AI Pillars (Section 6)
// ============================================================
export function DiagramAIPillars() {
  return (
    <svg
      viewBox="0 0 640 200"
      className="diagram__svg"
      role="img"
      aria-label="Tres pilares de IA en Odoo 19: pgvector, Agentes, Herramientas"
    >
      {[
        { x: 40,  color: 'oklch(78% 0.16 65)', label: '01 pgvector',  sub: 'Base vectorial' },
        { x: 240, color: 'oklch(70% 0.12 220)', label: '02 Agentes',   sub: 'Toma de decisiones' },
        { x: 440, color: 'oklch(72% 0.18 145)', label: '03 Herramientas', sub: 'Function calling' },
      ].map(({ x, color, label, sub }) => (
        <g key={label}>
          <rect x={x} y={20} width={160} height={160} rx="16" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
          <rect x={x + 12} y={32} width={136} height={4} rx="2" fill={color} opacity="0.7" />
          <text x={x + 80} y={90} textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="600" opacity="0.9">{label}</text>
          <text x={x + 80} y={112} textAnchor="middle" fill="currentColor" fontSize="11" opacity="0.5">{sub}</text>
        </g>
      ))}

      {/* Arrows between pillars */}
      <path d="M200 100 L240 100" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" markerEnd="url(#arrow2)" />
      <path d="M400 100 L440 100" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" markerEnd="url(#arrow2)" />
      <defs>
        <marker id="arrow2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="currentColor" opacity="0.4" />
        </marker>
      </defs>
    </svg>
  );
}

// ============================================================
// DIAGRAM: MCP Flow (Section 8)
// ============================================================
export function DiagramMCPFlow() {
  const steps = [
    { label: 'Usuario',      sub: 'Lenguaje natural' },
    { label: 'Claude',       sub: 'Razonamiento' },
    { label: 'MCP Server',   sub: '197+ herramientas' },
    { label: 'Odoo',         sub: 'PostgreSQL' },
  ];

  return (
    <svg
      viewBox="0 0 640 160"
      className="diagram__svg"
      role="img"
      aria-label="Flujo MCP: Usuario → Claude → MCP Server → Odoo"
    >
      <defs>
        <marker id="arrow3" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="currentColor" opacity="0.4" />
        </marker>
      </defs>
      {steps.map(({ label, sub }, i) => {
        const x = 20 + i * 155;
        return (
          <g key={label}>
            <rect x={x} y={40} width={130} height={80} rx="12" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
            <text x={x + 65} y={87} textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="600" opacity="0.9">{label}</text>
            <text x={x + 65} y={105} textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.5">{sub}</text>
            {i < steps.length - 1 && (
              <line
                x1={x + 130} y1={80}
                x2={x + 155} y2={80}
                stroke="currentColor"
                strokeOpacity="0.3"
                strokeWidth="1.5"
                markerEnd="url(#arrow3)"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
