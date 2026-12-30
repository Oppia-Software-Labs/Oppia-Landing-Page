import type { ReactNode } from 'react';
import type { Locale } from '@/i18n/i18n';

/** Details the founders still have to confirm. Replace every <Pending> before publishing. */
function Pending({ children }: { children: ReactNode }) {
  return <span className="border-b-[1.5px] border-dashed border-[#71717a] text-white">[{children}]</span>;
}

const linkClass =
  'text-white underline decoration-[#52525b] decoration-1 underline-offset-4 transition-colors hover:text-[#9cd8ff] hover:decoration-[#9cd8ff]';

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

const mail = (
  <a href="mailto:team@oppialabs.com" className={linkClass}>
    team@oppialabs.com
  </a>
);

const cal = <Ext href="https://cal.com/privacy">Cal.com</Ext>;
const prodhab = <Ext href="https://www.prodhab.go.cr">Prodhab</Ext>;

export type PrivacyBlock =
  | { type: 'text'; content: ReactNode }
  | { type: 'table'; heads: string[]; rows: ReactNode[][] }
  | { type: 'cards'; items: { title: string; text: string }[] };

export interface PrivacyContent {
  title: string;
  intro: string;
  updatedLabel: string;
  updated: ReactNode;
  indexLabel: string;
  summaryTitle: [string, string];
  summary: { title: string; text: string }[];
  sections: { id: string; title: string; blocks: PrivacyBlock[] }[];
}

const text = (content: ReactNode): PrivacyBlock => ({ type: 'text', content });

const en: PrivacyContent = {
  title: 'Privacy policy',
  intro: 'How Oppia Labs handles the data of the companies and people we work with.',
  updatedLabel: 'Last updated:',
  updated: <Pending>publication date</Pending>,
  indexLabel: 'On this page',
  summaryTitle: ['The short', 'version'],
  summary: [
    { title: 'Collection', text: 'We only collect what we need to reply, schedule and work with you.' },
    { title: 'Sharing', text: 'We do not sell your data. Only the companies listed here handle it for us.' },
    { title: 'Your project', text: 'Your project’s data is yours. We use it only for the work you hire us to do.' },
    { title: 'Your rights', text: 'You can see, correct or delete your data by writing to us.' },
  ],
  sections: [
    {
      id: 'responsible',
      title: 'Who is responsible',
      blocks: [
        text(
          <>
            Oppia Labs is responsible for the personal data described on this page. We are a software factory in Costa
            Rica, operated by <Pending>legal name</Pending>, <Pending>ID number</Pending>, with address at{' '}
            <Pending>address</Pending>.
          </>
        ),
        text(<>This policy covers our website and the services we provide to companies and individuals. For anything about your data, write to {mail}.</>),
      ],
    },
    {
      id: 'collection',
      title: 'What we collect and why',
      blocks: [
        text('We only ask for what each step needs.'),
        {
          type: 'table',
          heads: ['Where', 'What', 'Why', 'We keep it'],
          rows: [
            ['This website', 'IP address, browser and pages visited, recorded by our hosting provider', 'Keep the site running and safe', <Pending key="k">30 days</Pending>],
            ['Email', 'Your name, address and what you write', 'Reply and prepare a proposal', <><Pending>24 months</Pending> after our last contact</>],
            ['Booking a call', 'Name, email, date and your notes', 'Schedule and prepare the call', <><Pending>12 months</Pending> after the call</>],
            ['Our services', 'Contact, contract and billing details, and what you share with us during the work', 'Provide the service, support you and invoice it', 'During the contract, plus the time tax law requires'],
          ],
        },
        text('To book a call, your name and email are required: without them we cannot schedule it. Everything else is optional.'),
      ],
    },
    {
      id: 'projects',
      title: 'Data inside your project',
      blocks: [
        text(
          'When we work on your systems, we may come across data about your customers, your users or your team. That data stays yours: you decide what it is for, and we only use it to do the work you asked for. The contract sets the details, and this is how we approach each service.'
        ),
        {
          type: 'cards',
          items: [
            { title: 'Build', text: 'We use the access and the data the project needs. When it ends, we return or delete our copies.' },
            { title: 'Automate', text: 'The contract says which of your data can go into AI tools. We work with accounts in your name and test with anonymized data.' },
            { title: 'Security', text: 'We test only what you authorize in writing. The report is confidential, and at the end we remove our access and delete or return the evidence.' },
            { title: 'Consulting', text: 'We use what you tell us about you or your company only to prepare our sessions and recommendations, and to follow up on them.' },
          ],
        },
        text('If you use a product we built for another company, contact that company first. They are responsible for your data.'),
      ],
    },
    {
      id: 'consent',
      title: 'Your consent',
      blocks: [
        text('We ask for your permission before you send us your data, for example when you book a call or hire a service. Receiving news about our services is a separate choice.'),
        text(<>You can change your mind at any time by writing to {mail}. It does not affect what we did before.</>),
      ],
    },
    {
      id: 'providers',
      title: 'Who else handles it',
      blocks: [
        text('We do not sell your data. These companies store or process it for us, outside Costa Rica.'),
        {
          type: 'table',
          heads: ['Company', 'What it does for us', 'Where'],
          rows: [
            [cal, 'Call bookings', 'United States'],
            [<Pending key="c">Google Workspace</Pending>, 'Email and documents', <Pending key="w">United States</Pending>],
            [<Pending key="c">Vercel</Pending>, 'Website hosting', <Pending key="w">United States</Pending>],
          ],
        },
        text('Apart from these companies, we do not share your data with third parties, unless the law requires it.'),
      ],
    },
    {
      id: 'protection',
      title: 'How we protect it',
      blocks: [
        text('Only the people who need your data can see it. No system is completely safe, so if an incident affects your data we will tell you and Prodhab, the Costa Rican data protection agency, within the five business days the law sets.'),
        text('We never keep personal data for more than ten years after its purpose ends, unless a law requires it.'),
      ],
    },
    {
      id: 'rights',
      title: 'Your rights',
      blocks: [
        text('You can ask us to show you the data we have about you, correct it, update it or delete it. It is free, wherever you live.'),
        text(<>Write to {mail} with the subject “Privacy”. We answer within five business days. If you are not satisfied, you can file a complaint with {prodhab}.</>),
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies',
      blocks: [
        text('This website does not use analytics or advertising cookies. It only saves your language choice in your browser, and you can delete it there at any time.'),
        text('Since we do not track you, nothing changes if your browser sends a Do Not Track signal. When you open Cal.com or our social networks, their own policies apply.'),
      ],
    },
    {
      id: 'changes',
      title: 'Changes to this page',
      blocks: [text('If something important changes, we will announce it here and update the date at the top. This page is available in Spanish and English. If they differ, the Spanish version applies.')],
    },
  ],
};

const es: PrivacyContent = {
  title: 'Política de privacidad',
  intro: 'Cómo maneja Oppia Labs los datos de las empresas y personas con las que trabaja.',
  updatedLabel: 'Última actualización:',
  updated: <Pending>fecha de publicación</Pending>,
  indexLabel: 'En esta página',
  summaryTitle: ['En', 'resumen'],
  summary: [
    { title: 'Recolección', text: 'Solo recogemos lo que necesitamos para responderte, agendar y trabajar contigo.' },
    { title: 'Terceros', text: 'No vendemos tus datos. Solo los manejan por nosotros las empresas de esta lista.' },
    { title: 'Tu proyecto', text: 'Los datos de tu proyecto son tuyos. Los usamos solo para el trabajo que nos contratas.' },
    { title: 'Tus derechos', text: 'Puedes ver, corregir o borrar tus datos si nos escribes.' },
  ],
  sections: [
    {
      id: 'responsible',
      title: 'Quién es responsable',
      blocks: [
        text(
          <>
            Oppia Labs es responsable de los datos personales que se describen en esta página. Somos una fábrica de
            software de Costa Rica, operada por <Pending>nombre legal</Pending>, <Pending>número de cédula</Pending>, con
            domicilio en <Pending>dirección</Pending>.
          </>
        ),
        text(<>Esta política cubre nuestro sitio web y los servicios que damos a empresas y personas. Para cualquier tema sobre tus datos, escribe a {mail}.</>),
      ],
    },
    {
      id: 'collection',
      title: 'Qué recogemos y para qué',
      blocks: [
        text('Solo pedimos lo que hace falta en cada paso.'),
        {
          type: 'table',
          heads: ['Dónde', 'Qué', 'Para qué', 'Cuánto lo guardamos'],
          rows: [
            ['Este sitio web', 'Dirección IP, navegador y páginas visitadas, que registra nuestro proveedor de hosting', 'Mantener el sitio funcionando y seguro', <Pending key="k">30 días</Pending>],
            ['Correo', 'Tu nombre, tu dirección y lo que nos escribes', 'Responderte y preparar una propuesta', <><Pending>24 meses</Pending> desde el último contacto</>],
            ['Agendar una llamada', 'Nombre, correo, fecha y tus notas', 'Agendar y preparar la llamada', <><Pending>12 meses</Pending> después de la llamada</>],
            ['Nuestros servicios', 'Datos de contacto, contrato y facturación, y lo que compartes con nosotros durante el trabajo', 'Dar el servicio, darte soporte y facturarlo', 'Durante el contrato, más el plazo que pide la ley tributaria'],
          ],
        },
        text('Para agendar una llamada necesitamos tu nombre y tu correo: sin ellos no podemos hacerlo. Lo demás es opcional.'),
      ],
    },
    {
      id: 'projects',
      title: 'Los datos de tu proyecto',
      blocks: [
        text(
          'Cuando trabajamos en tus sistemas, podemos encontrar datos de tus clientes, tus usuarios o tu equipo. Esos datos siguen siendo tuyos: tú decides para qué son y nosotros solo los usamos para hacer el trabajo que nos pediste. El contrato define los detalles, y así lo manejamos en cada servicio.'
        ),
        {
          type: 'cards',
          items: [
            { title: 'Desarrollo', text: 'Usamos los accesos y los datos que el proyecto necesita. Cuando termina, devolvemos o borramos nuestras copias.' },
            { title: 'Automatización', text: 'El contrato dice cuáles de tus datos pueden entrar en herramientas de IA. Trabajamos con cuentas a tu nombre y probamos con datos anonimizados.' },
            { title: 'Seguridad', text: 'Probamos solo lo que autorizas por escrito. El informe es confidencial, y al final retiramos nuestros accesos y borramos o devolvemos la evidencia.' },
            { title: 'Consultoría', text: 'Usamos lo que nos cuentas de ti o de tu empresa solo para preparar las sesiones y recomendaciones, y darles seguimiento.' },
          ],
        },
        text('Si usas un producto que hicimos para otra empresa, contacta primero a esa empresa. Ella es responsable de tus datos.'),
      ],
    },
    {
      id: 'consent',
      title: 'Tu consentimiento',
      blocks: [
        text('Te pedimos permiso antes de que nos envíes tus datos, por ejemplo cuando agendas una llamada o contratas un servicio. Recibir noticias de nuestros servicios es una decisión aparte.'),
        text(<>Puedes cambiar de opinión cuando quieras escribiendo a {mail}. Eso no afecta lo que hicimos antes.</>),
      ],
    },
    {
      id: 'providers',
      title: 'Quién más los maneja',
      blocks: [
        text('No vendemos tus datos. Estas empresas los guardan o procesan por nosotros, fuera de Costa Rica.'),
        {
          type: 'table',
          heads: ['Empresa', 'Qué hace por nosotros', 'Dónde'],
          rows: [
            [cal, 'Reserva de llamadas', 'Estados Unidos'],
            [<Pending key="c">Google Workspace</Pending>, 'Correo y documentos', <Pending key="w">Estados Unidos</Pending>],
            [<Pending key="c">Vercel</Pending>, 'Hosting del sitio web', <Pending key="w">Estados Unidos</Pending>],
          ],
        },
        text('Fuera de estas empresas, no compartimos tus datos con terceros, salvo que la ley lo exija.'),
      ],
    },
    {
      id: 'protection',
      title: 'Cómo los protegemos',
      blocks: [
        text('Solo ven tus datos las personas que los necesitan. Ningún sistema es completamente seguro, así que si un incidente afecta tus datos te avisaremos a ti y a la Prodhab, la agencia de protección de datos de Costa Rica, dentro de los cinco días hábiles que fija la ley.'),
        text('Nunca guardamos datos personales más de diez años después de que termina su finalidad, salvo que una ley lo exija.'),
      ],
    },
    {
      id: 'rights',
      title: 'Tus derechos',
      blocks: [
        text('Puedes pedirnos que te mostremos los datos que tenemos sobre ti, que los corrijamos, los actualicemos o los borremos. Es gratis, vivas donde vivas.'),
        text(<>Escribe a {mail} con el asunto “Privacidad”. Respondemos en cinco días hábiles. Si no quedas conforme, puedes presentar una denuncia ante la {prodhab}.</>),
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies',
      blocks: [
        text('Este sitio no usa cookies de analítica ni de publicidad. Solo guarda en tu navegador el idioma que elegiste, y puedes borrarlo ahí cuando quieras.'),
        text('Como no te rastreamos, nada cambia si tu navegador envía una señal de Do Not Track. Cuando abres Cal.com o nuestras redes sociales, aplican sus propias políticas.'),
      ],
    },
    {
      id: 'changes',
      title: 'Cambios en esta página',
      blocks: [text('Si cambia algo importante, lo anunciaremos aquí y actualizaremos la fecha de arriba. Esta página está en español e inglés. Si hay diferencias, aplica la versión en español.')],
    },
  ],
};

export const PRIVACY_CONTENT: Record<Locale, PrivacyContent> = { en, es };
