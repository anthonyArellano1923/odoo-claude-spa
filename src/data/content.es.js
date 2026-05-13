export const es = {
  lang: 'es',

  nav: {
    brand: 'Odoo',
    brandAccent: '+ Claude',
    links: [
      { href: '#arquitectura',    label: 'Arquitectura' },
      { href: '#ediciones',       label: 'Ediciones' },
      { href: '#automatizacion',  label: 'Automatización' },
      { href: '#studio',          label: 'Studio' },
      { href: '#ia-nativa',       label: 'IA nativa' },
      { href: '#claude',          label: 'Claude' },
      { href: '#mcp',             label: 'MCP' },
    ],
    themeLabel:   'Cambiar tema',
    langLabel:    'Idioma: Español',
  },

  hero: {
    eyebrow:   'Informe técnico · Odoo 19 + Claude',
    title:     ['El ERP que aprende', ' a pensar'],
    titleItalic: 'a pensar',
    subtitle:  'La convergencia entre el ERP de código abierto más adoptado del mundo y la inteligencia artificial agéntica redefine lo que es posible en la automatización empresarial.',
    chips: [
      '13 millones de usuarios',
      'Python + PostgreSQL',
      'MCP · 197+ herramientas',
      'Claude Opus / Sonnet / Haiku',
    ],
    scrollLabel: 'Explorar',
  },

  arquitectura: {
    label:    '01 · Arquitectura',
    title:    'Núcleo modular sobre Python y PostgreSQL',
    subtitle: 'Odoo se estructura como un núcleo estable que orquesta más de 30 aplicaciones empresariales nativas, todas compartiendo una misma base de datos relacional y un ORM unificado.',
    stats: [
      { value: '13M+',  label: 'Usuarios activos' },
      { value: '30+',   label: 'Apps nativas' },
      { value: '2005',  label: 'Año de fundación' },
      { value: '100%',  label: 'Open source (Community)' },
    ],
    body: 'El modelo de datos unificado elimina silos de información: un pedido de venta activa la reserva de stock, genera el albarán y crea la factura — sin integraciones externas. El ORM de Odoo abstrae las operaciones SQL, mientras PostgreSQL garantiza consistencia ACID incluso en escenarios de alta concurrencia. Este diseño permite que Claude consulte y escriba sobre el mismo grafo de objetos que usan los usuarios humanos.',
  },

  ediciones: {
    label:   '02 · Ediciones',
    title:   'Community vs Enterprise',
    subtitle: 'Odoo se distribuye en dos ediciones con filosofías distintas de acceso y capacidades.',
    rows: [
      {
        feature:     'Licencia',
        community:   'LGPL v3 — código fuente abierto',
        enterprise:  'Propietaria — fuente disponible bajo acuerdo',
      },
      {
        feature:     'Aplicación móvil',
        community:   'No oficial',
        enterprise:  'Aplicación nativa iOS / Android',
      },
      {
        feature:     'Contabilidad',
        community:   'Módulo básico sin localizaciones',
        enterprise:  'Localización completa, EDI, SEPA, cierres fiscales',
      },
      {
        feature:     'Logística avanzada',
        community:   'Rutas básicas',
        enterprise:  'Multi-almacén, rutas complejas, código de barras',
      },
      {
        feature:     'Personalización sin código',
        community:   'Limitada',
        enterprise:  'Odoo Studio completo: vistas, automatizaciones, informes',
      },
      {
        feature:     'IA nativa (Odoo 19)',
        community:   'Parcial',
        enterprise:  'Agentes, herramientas vectoriales, integraciones LLM',
      },
      {
        feature:     'Soporte',
        community:   'Comunidad (foros, GitHub)',
        enterprise:  'SLA garantizado + Success Pack',
      },
    ],
    colCommunity:  'Community',
    colEnterprise: 'Enterprise',
    colFeature:    'Característica',
  },

  automatizacion: {
    label:   '03 · Automatización',
    title:   'Automatización transversal',
    subtitle: 'Odoo conecta los flujos de negocio de extremo a extremo. La IA de Claude amplifica cada nodo de la cadena.',
    cards: [
      {
        tag:   'CRM & Ventas',
        title: 'Pipeline inteligente',
        body:  'Seguimiento de oportunidades, correos automáticos, recordatorios de actividad y análisis de probabilidad de cierre. Claude puede clasificar leads entrantes y redactar propuestas personalizadas directamente desde el CRM.',
      },
      {
        tag:   'Cadena de suministro',
        title: 'Reabastecimiento automático',
        body:  'Reglas de stock mínimo y punto de reorden generan órdenes de compra sin intervención humana. Claude analiza históricos de demanda y ajusta los parámetros de reabastecimiento con recomendaciones contextuales.',
      },
      {
        tag:   'Contabilidad',
        title: 'OCR de facturas',
        body:  'El módulo de digitalización extrae proveedor, importe, fecha e impuestos de facturas en PDF o imagen. La conciliación bancaria y el cierre de período se automatizan con reglas configurables en Studio.',
      },
      {
        tag:   'RRHH',
        title: 'Nómina y ausencias',
        body:  'Flujos de aprobación de vacaciones, cálculo automático de nómina según convenio y gestión de evaluaciones de desempeño. Claude puede responder consultas de empleados sobre políticas en lenguaje natural.',
      },
      {
        tag:   'Fabricación',
        title: 'MRP adaptativo',
        body:  'El módulo de planificación de recursos de fabricación calcula órdenes de producción según demanda prevista, capacidad de taller y disponibilidad de componentes — integrado con el inventario en tiempo real.',
      },
    ],
  },

  studio: {
    label:   '04 · Motor de acciones',
    title:   'Motor de acciones y Odoo Studio',
    subtitle: 'Studio permite crear automatizaciones de negocio mediante cuatro tipos de activadores, sin necesidad de programar. Claude puede diseñar y documentar estas reglas a partir de descripciones en lenguaje natural.',
    rows: [
      {
        trigger:  'Al Guardar',
        when:     'Cada vez que se crea o actualiza un registro',
        example:  'Enviar email de confirmación al confirmar un pedido de venta',
        usecase:  'Notificaciones, actualizaciones de campo, integraciones webhook',
      },
      {
        trigger:  'Al Cambio UI',
        when:     'Al modificar un campo en la interfaz sin guardar aún',
        example:  'Recalcular precio total al cambiar cantidad o descuento',
        usecase:  'Cálculos en tiempo real, validaciones de formulario',
      },
      {
        trigger:  'Condición temporal',
        when:     'Basado en fecha/hora relativa a un campo del registro',
        example:  'Recordatorio 3 días antes de la fecha de entrega',
        usecase:  'Seguimientos, escalados, recordatorios de vencimiento',
      },
      {
        trigger:  'Al Eliminar',
        when:     'Antes de que se borre un registro',
        example:  'Archivar documentos vinculados antes de eliminar un contacto',
        usecase:  'Auditoría, limpieza de datos relacionados, notificación de bajas',
      },
    ],
    colTrigger:  'Activador',
    colWhen:     'Cuándo se dispara',
    colExample:  'Ejemplo práctico',
    colUsecase:  'Casos de uso',
  },

  iaNativa: {
    label:   '05 · Odoo 19',
    title:   'IA nativa en Odoo 19',
    subtitle: 'La versión 19 integra tres pilares fundamentales que convierten a Odoo en una plataforma AI-first, compatible con cualquier modelo de lenguaje.',
    pillars: [
      {
        number: '01',
        title:  'Base vectorial con pgvector',
        body:   'Odoo 19 incorpora pgvector directamente en PostgreSQL. Esto permite almacenar embeddings de registros de negocio (productos, clientes, contratos) y realizar búsquedas semánticas sin infraestructura adicional. Claude utiliza esta base para responder preguntas con contexto real de la empresa.',
      },
      {
        number: '02',
        title:  'Agentes de IA',
        body:   'Los agentes de Odoo 19 son entidades configurables que ejecutan flujos de decisión autónomos: consultan el estado de pedidos, actualizan registros y escalan casos complejos a operadores humanos. Claude actúa como el motor de razonamiento detrás de estos agentes.',
      },
      {
        number: '03',
        title:  'Herramientas de IA',
        body:   'Un catálogo de herramientas expone funciones de negocio específicas (leer stock, crear factura, buscar proveedor) que los agentes pueden invocar. El diseño es análogo al function calling de Claude: cada herramienta tiene nombre, descripción y esquema de parámetros.',
      },
    ],
  },

  claude: {
    label:   '06 · Integración',
    title:   'Integración de Claude en Odoo',
    subtitle: 'Los módulos disponibles en Odoo Apps Store conectan Claude con el grafo de datos de Odoo mediante llamadas a la API de Anthropic, con prompt caching para reducir latencia y coste.',
    modules: [
      { name: 'ai_claude',         desc: 'Módulo base de integración — gestión de credenciales, configuración de modelo y funciones comunes compartidas por todos los módulos Claude.' },
      { name: 'viavista_ai_claude', desc: 'Extensión de capacidades: análisis de documentos, generación de contenido de marketing, resumen de threads de soporte y asistente de ventas.' },
    ],
    caching: {
      title:   'Prompt caching — ~90% de reducción de costes',
      body:    'El contexto del sistema de Odoo (esquema de módulos, reglas de negocio, instrucciones del asistente) se mantiene en caché entre llamadas. Claude reconoce el prefijo cacheado y solo factura los tokens del prompt del usuario, reduciendo el coste operativo hasta un 90% en flujos conversacionales repetitivos.',
    },
    models: [
      {
        model:    'Claude Opus 4.5',
        tier:     'Razonamiento profundo',
        odoo:     'Análisis financiero complejo, auditorías de proceso, diseño de automatizaciones, documentación técnica',
        context:  '200K tokens',
      },
      {
        model:    'Claude Sonnet 4.5',
        tier:     'Equilibrio velocidad/calidad',
        odoo:     'Procesamiento de pedidos, respuestas a clientes, clasificación de leads, generación de informes',
        context:  '200K tokens',
      },
      {
        model:    'Claude Haiku 4.5',
        tier:     'Alta velocidad',
        odoo:     'Autocompletado de campos, validaciones en tiempo real, resúmenes breves, notificaciones inteligentes',
        context:  '200K tokens',
      },
    ],
    colModel:   'Modelo',
    colTier:    'Perfil',
    colOdoo:    'Casos de uso en Odoo',
    colContext:  'Contexto',
  },

  mcp: {
    label:   '07 · MCP y Gobernanza',
    title:   'MCP como puente Odoo ↔ Claude',
    subtitle: 'El Model Context Protocol estandariza cómo Claude descubre y ejecuta operaciones de negocio sobre Odoo, sin acoplamiento directo a la API.',
    flowSteps: [
      { step: '1', label: 'Consulta del usuario', desc: 'El usuario formula una petición en lenguaje natural desde cualquier interfaz.' },
      { step: '2', label: 'Razonamiento Claude', desc: 'Claude interpreta la intención, selecciona herramientas del catálogo MCP y planifica la ejecución.' },
      { step: '3', label: 'Traducción MCP', desc: 'El servidor MCP mapea la llamada de herramienta al endpoint RPC o REST correspondiente de Odoo.' },
      { step: '4', label: 'Ejecución en Odoo', desc: 'Odoo valida permisos, ejecuta la operación sobre PostgreSQL y devuelve el resultado estructurado.' },
    ],
    toolsCount: '197+',
    toolsLabel: 'herramientas MCP disponibles',
    risks: [
      {
        risk:        'Criterio de negocio',
        level:       'Alto',
        description: 'La IA puede ejecutar acciones que requieren juicio contextual (aprobar un crédito, cambiar precios). Sin supervisión, el modelo puede actuar de forma correcta técnicamente pero incorrecta para el negocio.',
        mitigation:  'Definir flujos human-in-the-loop para operaciones de alto impacto. Configurar límites de autorización por rol en las herramientas MCP.',
      },
      {
        risk:        'Deuda técnica',
        level:       'Medio',
        description: 'Las personalizaciones de Odoo (módulos propietarios, vistas modificadas) pueden crear inconsistencias que el modelo no entiende correctamente, generando alucinaciones contextuales.',
        mitigation:  'Documentar el esquema personalizado en el contexto de sistema. Usar pgvector para que el modelo acceda a ejemplos reales de uso.',
      },
      {
        risk:        'Dependencia estratégica',
        level:       'Medio',
        description: 'La concentración en un único proveedor de LLM (Anthropic) crea riesgo de continuidad ante cambios de precio, política de uso o disponibilidad de la API.',
        mitigation:  'Diseñar la capa de integración con abstracción de proveedor. Evaluar modelos alternativos con el mismo interfaz (compatible con OpenAI API).',
      },
    ],
    colRisk:        'Riesgo',
    colLevel:       'Nivel',
    colDesc:        'Descripción',
    colMitigation:  'Mitigación',
    conclusion: {
      quote: 'La combinación de Odoo y Claude no es solo una integración técnica — es un cambio de paradigma en cómo las organizaciones interactúan con sus datos operativos.',
      attr:  'Informe técnico: Odoo, Claude y Automatización Empresarial',
    },
  },

  footer: {
    brand:   'Odoo',
    brandAccent: '+ Claude',
    tagline: 'Análisis técnico sobre la convergencia del ERP de código abierto más adoptado del mundo con la inteligencia artificial agéntica.',
    sectionsTitle: 'Secciones',
    sections: [
      { href: '#arquitectura',   label: 'Arquitectura' },
      { href: '#ediciones',      label: 'Ediciones' },
      { href: '#automatizacion', label: 'Automatización' },
      { href: '#studio',         label: 'Studio & Motor de acciones' },
      { href: '#ia-nativa',      label: 'IA nativa Odoo 19' },
      { href: '#claude',         label: 'Integración Claude' },
      { href: '#mcp',            label: 'MCP y Gobernanza' },
    ],
    refsTitle: 'Referencias',
    refs: [
      { href: 'https://apps.odoo.com', label: 'Odoo Apps Store' },
      { href: 'https://www.odoo.com/documentation/19.0/', label: 'Documentación Odoo 19' },
      { href: 'https://www.anthropic.com', label: 'Anthropic' },
      { href: 'https://www.anthropic.com/claude', label: 'Claude' },
      { href: 'https://modelcontextprotocol.io', label: 'Model Context Protocol' },
    ],
    credit:  'Basado en el informe: Odoo, Claude y Automatización Empresarial',
    copy:    '© 2025 · Análisis técnico independiente',
  },
};
