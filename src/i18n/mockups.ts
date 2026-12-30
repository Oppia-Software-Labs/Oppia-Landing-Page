import { useAppStore } from '@/store/store';

/**
 * Sample texts inside the graphics of "Services" and "How we work".
 * The English text is the key; edit the right side to change the Spanish version.
 */
const MOCKUPS_ES: Record<string, string> = {
  // Services · Build
  'app.yourcompany.com': 'app.tuempresa.com',
  Orders: 'Pedidos',
  Clients: 'Clientes',
  Inventory: 'Inventario',
  Reports: 'Reportes',
  Stock: 'Stock',
  'Deployed · v1.4': 'Publicado · v1.4',

  // Services · Automate
  Email: 'Correo',
  WhatsApp: 'WhatsApp',
  Spreadsheets: 'Hojas de cálculo',
  CRM: 'CRM',

  // Services · Security
  'Security report': 'Reporte de seguridad',
  'Full pentest · web and API': 'Pentest completo · web y API',
  HIGH: 'ALTA',
  MEDIUM: 'MEDIA',
  LOW: 'BAJA',
  'Exposed API key': 'Clave de API expuesta',
  'Missing rate limit on login': 'Login sin límite de intentos',
  'Outdated library': 'Librería desactualizada',
  'Weak password rules': 'Reglas de contraseña débiles',
  Fixed: 'Corregido',
  'In review': 'En revisión',
  'Fix report included': 'Incluye reporte de correcciones',

  // Services · Consulting
  'Team workshop': 'Taller para el equipo',
  '3 of 4': '3 de 4',
  'AI basics for the whole team': 'Bases de IA para todo el equipo',
  'Prompts for sales and support': 'Prompts para ventas y soporte',
  'Automate your weekly report': 'Automatiza tu reporte semanal',
  'Your own assistant': 'Tu propio asistente',
  '12 people': '12 personas',

  // How we work · 01
  December: 'Diciembre',
  Week: 'Semana',
  Month: 'Mes',
  Mon: 'Lun',
  Tue: 'Mar',
  Wed: 'Mié',
  Thu: 'Jue',
  Fri: 'Vie',
  'Intro call': 'Llamada inicial',
  '10:30 · Oppia': '10:30 · Oppia',
  'Team sync': 'Reunión interna',

  // How we work · 02
  'Orders live in a spreadsheet': 'Pedidos en una hoja de cálculo',
  'No real-time stock': 'Stock sin tiempo real',
  'Invoices typed twice': 'Facturas digitadas dos veces',
  'High impact': 'Impacto alto',
  Medium: 'Medio',

  // How we work · 03
  'Proposal for Your Company': 'Propuesta para Tu Empresa',
  'v2 · 6 pages': 'v2 · 6 páginas',
  '01 · SCOPE': '01 · ALCANCE',
  'Orders module': 'Módulo de pedidos',
  'Inventory sync': 'Inventario al día',
  'Client portal': 'Portal de clientes',
  'Admin dashboard': 'Panel administrativo',
  '02 · TIMELINE': '02 · TIEMPOS',
  W1: 'S1',
  W3: 'S3',
  W5: 'S5',
  W7: 'S7',
  Design: 'Diseño',
  Build: 'Desarrollo',
  Launch: 'Lanzamiento',
  Support: 'Soporte',
  '03 · PRICE': '03 · PRECIO',
  'Written before we start': 'Por escrito antes de empezar',
  'Your Company': 'Tu Empresa',
  APPROVED: 'APROBADO',

  // How we work · 04
  Today: 'Hoy',
  Paid: 'Pagado',
  Sent: 'Enviado',
  'v1.0 is live': 'La v1.0 está en línea',
  'Your team is using it today': 'Tu equipo ya la está usando',
  'Orders · this week': 'Pedidos · esta semana',
  SUPPORT: 'SOPORTE',
  'Can we export orders to Excel?': '¿Podemos exportar los pedidos a Excel?',
  "Done, it's in v1.0.3": 'Listo, ya está en la v1.0.3',
  'v1.1 · Next week': 'v1.1 · Próxima semana',
  'Monthly review · every month': 'Revisión mensual · cada mes',
};

export function useMockupText() {
  const locale = useAppStore((state) => state.locale);
  return (text: string): string => (locale === 'es' ? MOCKUPS_ES[text] ?? text : text);
}
