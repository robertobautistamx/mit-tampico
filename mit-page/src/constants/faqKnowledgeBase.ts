export interface FaqEntry {
  keywords: string[];
  answer: string;
  isCotizador?: boolean;
  isWhatsApp?: boolean;
}

const FAQ_ES: FaqEntry[] = [
  {
    keywords: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches', 'saludos', 'hey'],
    answer: '¡Hola! ¿En qué podemos ayudarte hoy?',
  },
  {
    keywords: ['cotiz', 'cotizacion', 'presupuesto', 'cuanto cuesta', 'precio', 'cotizar'],
    answer:
      'Puedes generar una cotización oficial de electricidad al instante y descargarla en Excel. Haz clic en el botón a continuación para abrir el cotizador interactivo.',
    isCotizador: true,
  },
  {
    keywords: ['telefono', 'celular', 'llamar', 'numero', 'contacto', 'horario', 'hora', 'atienden'],
    answer:
      'Teléfonos de contacto:\n• +52 833 147 4478\n• +52 833 382 1860\n\nHorario de atención:\nLun - Vie: 08:00 - 18:00\nSáb: 08:00 - 13:00',
  },
  {
    keywords: ['zona', 'donde', 'cobertura', 'tampico', 'madero', 'altamira', 'ubica', 'tabasco', 'ciudad', 'direccion'],
    answer:
      'Brindamos servicio a domicilio en Tampico, Ciudad Madero, Altamira y zonas conurbadas en Tamaulipas, así como proyectos en Villahermosa, Tabasco.',
  },
  {
    keywords: ['clima', 'aire', 'minisplit', 'refrigeracion', 'refrigerac', 'climatiz', 'mantenimiento clima', 'gas', 'frio', 'climas'],
    answer:
      'Servicios de Climatización y Refrigeración:\n• Instalación de Minisplit y Split\n• Mantenimiento preventivo y correctivo\n• Carga de gas refrigerante\n• Reparación de fallas en A/C y cambio de refacciones.',
  },
  {
    keywords: ['pagina', 'web', 'computadora', 'laptop', 'sistema', 'app', 'aplicacion', 'desarrollo', 'informatica', 'software'],
    answer:
      'Servicios de Informática y Tecnología:\n• Desarrollo de páginas web y landing pages\n• Desarrollo de aplicaciones móviles\n• Reparación de laptops y computadoras\n• Instalación de software y formateo\n• Soporte técnico remoto y presencial.',
  },
  {
    keywords: ['electric', 'luz', 'acometida', 'tablero', 'corto', 'tierra', 'pastilla', 'falla'],
    answer:
      'Servicios Eléctricos:\n• Instalación de acometidas 110V y 220V\n• Cambio y actualización de tableros eléctricos\n• Reparación de cortocircuitos y fallas\n• Instalación de lámparas, contactos y centros de carga.',
  },
  {
    keywords: ['whatsapp', 'mensaj', 'chat', 'directo', 'hablar'],
    answer:
      'Teléfonos de atención directa y chat por WhatsApp:\n• +52 833 147 4478\n• +52 833 382 1860\n\nHaz clic en el número con el que deseas chatear a continuación:',
    isWhatsApp: true,
  },
  {
    keywords: ['pago', 'anticipo', 'factura', 'transferencia', 'tarjeta'],
    answer:
      'Aceptamos transferencias bancarias, efectivo y depósitos. Para proyectos y trabajos mayores se solicita un 60% de anticipo para iniciar la compra de materiales y programación del servicio.',
  },
];

const FAQ_EN: FaqEntry[] = [
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'greetings'],
    answer: 'Hello! How can we assist you today?',
  },
  {
    keywords: ['quote', 'estimate', 'cost', 'price', 'pricing', 'electrical quote'],
    answer:
      'You can generate an official electrical quote instantly and download it in Excel format. Click the button below to open our interactive quote builder.',
    isCotizador: true,
  },
  {
    keywords: ['phone', 'call', 'number', 'contact', 'hours', 'schedule', 'open'],
    answer:
      'Contact numbers:\n• +52 833 147 4478\n• +52 833 382 1860\n\nBusiness hours:\nMon - Fri: 08:00 - 18:00\nSat: 08:00 - 13:00',
  },
  {
    keywords: ['area', 'where', 'coverage', 'tampico', 'madero', 'altamira', 'location', 'tabasco', 'cities', 'serve'],
    answer:
      'We provide on-site service across Tampico, Ciudad Madero, Altamira, and surrounding areas in Tamaulipas, as well as projects in Villahermosa, Tabasco.',
  },
  {
    keywords: ['hvac', 'air', 'minisplit', 'cooling', 'ac', 'conditioning', 'refrigerant', 'cold'],
    answer:
      'HVAC & Cooling Services:\n• Mini-split and Split installation\n• Preventive and corrective maintenance\n• Refrigerant charging\n• A/C troubleshooting and parts replacement.',
  },
  {
    keywords: ['website', 'web', 'computer', 'laptop', 'it', 'app', 'software', 'support', 'tech'],
    answer:
      'IT & Software Services:\n• Custom websites and landing pages\n• Mobile application development\n• Laptop and desktop diagnostics & repair\n• OS and software installation\n• Remote and on-site technical support.',
  },
  {
    keywords: ['electric', 'power', 'panel', 'breaker', 'short circuit', 'wiring', 'outlet', 'lighting'],
    answer:
      'Electrical Services:\n• 110V and 220V service drops\n• Breaker panel upgrades and replacement\n• Short-circuit and fault repair\n• Lighting, outlets, and load centers.',
  },
  {
    keywords: ['whatsapp', 'message', 'chat', 'direct', 'talk'],
    answer:
      'Direct WhatsApp support lines:\n• +52 833 147 4478\n• +52 833 382 1860\n\nClick the number you would like to chat with below:',
    isWhatsApp: true,
  },
  {
    keywords: ['payment', 'deposit', 'invoice', 'transfer', 'card'],
    answer:
      'We accept bank transfers, cash, and deposits. For larger projects, a 60% deposit is required to cover materials and schedule execution.',
  },
];

export function getFaqKnowledgeBase(lang: string): FaqEntry[] {
  return lang.startsWith('en') ? FAQ_EN : FAQ_ES;
}
