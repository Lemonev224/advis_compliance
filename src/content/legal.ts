/* Privacy policy and terms, in the site's three languages.
   Keep the three versions saying the same thing. In the text, **bold** and
   [link](address) work; a list is written as an array, and
   becomes a table if every item starts with **a label**; "company" shows the
   details from company.ts. */
import { contactEmail } from "./contact";

export type Block = string | string[];
export type Section = { title: string; body: Block[] };
export type LegalDoc = { title: string; description: string; intro: string; summary: string[]; sections: Section[] };
export type LegalName = "privacy" | "terms";

const mail = `[${contactEmail}](mailto:${contactEmail})`;
const apda = "[www.apda.ad](https://www.apda.ad)";
const w3f = "[Web3Forms](https://web3forms.com/privacy)";

export const legal: Record<string, Record<LegalName, LegalDoc>> = {
  en: {
    privacy: {
      title: "Privacy policy",
      description: "What personal data Advisorly collects through this website, why, who receives it, how long it is kept and what your rights are.",
      intro: "This policy explains what personal data we collect through www.advisorly.tech, why we use it and what you can ask us to do with it. It follows Andorra's Law 29/2021 of 28 October on personal data protection (LQPD) and its implementing regulation, Decree 391/2022.",
      summary: [
        `We use the details you send us to reply to you and prepare what you ask for.`,
        `We don't sell your data or send you advertising.`,
        `We count visits without cookies. The site's only cookie remembers your language.`,
        `You can ask us to see, correct or delete your data at any time, at ${mail}.`,
      ],
      sections: [
        { title: "Who is responsible for your data", body: ["The controller of your data is:", "company", `For anything to do with your data, write to ${mail}.`] },
        { title: "What we collect", body: [
          [
            "**When you use the contact form:** your name and email address, which we need in order to reply. If you choose to give them, also your business name, phone number, main problem and message.",
            "**When you email us:** your address and whatever you write to us.",
            "**When you visit the site:** our hosting provider records technical data such as your IP address, browser and time of visit. When you send the form, the form service also records your IP address, your browser, the time and the page you came from.",
            "**Visitor statistics:** which pages are visited, what is clicked, the page you came from, and your type of browser and device. Your IP address is used for a moment to count visits and is not kept with the statistics. What you type in the form is never included.",
          ],
          "Please don't send us sensitive information, such as health data, or other people's personal data through the form.",
        ] },
        { title: "Why we use it and on what legal basis", body: [
          ["**To answer your enquiry and prepare an audit or proposal you ask for.** Basis: steps taken at your request before a contract (article 6.1.b of the LQPD).",
           "**To keep the site and the form secure and block spam.** Basis: our legitimate interest in protecting them (article 6.1.f).",
           "**To understand how the site is used and improve it.** Basis: our legitimate interest in having a site that works well (article 6.1.f).",
           "**To keep a record of enquiries and defend ourselves against possible claims.** Basis: our legitimate interest in having that record (article 6.1.f).",
           "**To meet our legal obligations**, when the law requires it (article 6.1.c)."],
          "We don't use your data to send advertising, and we don't make automated decisions or build profiles with it.",
        ] },
        { title: "Who receives it", body: [
          "We don't sell your data. These companies handle it for us so that the site can work:",
          [`**${w3f}**: receives the form and forwards it to our inbox. It also uses its own suppliers, including services that check for spam.`,
           "**[PostHog](https://posthog.com/privacy)**: produces our visitor statistics.",
           "**Our email provider**: stores the messages we receive.",
           "**Our hosting provider**: serves the website and keeps its technical records."],
          "We may also have to give data to authorities or courts when the law requires it.",
        ] },
        { title: "Transfers outside Andorra", body: [
          "Some of these providers work outside Andorra. Web3Forms operates from India and uses servers in several regions. India doesn't have a decision recognising that its data protection is equivalent to Andorra's.",
          "PostHog stores our visitor statistics in Germany, in the European Union. PostHog's own staff and suppliers may be in other countries, and its data processing agreement covers those transfers.",
          "We send the form data to Web3Forms because it is needed to deal with the request you make (article 45 of the LQPD). Web3Forms also offers a data processing agreement that includes the European Commission's standard contractual clauses.",
          `If you would rather not have your data go through the form, email us directly at ${mail}.`,
        ] },
        { title: "When a project involves your customers' or staff's data", body: [
          "If our work means handling personal data that belongs to your business, such as your customers' bookings or your staff's shifts, you decide what it is used for and we handle it only on your instructions.",
          "Before we start, we sign a data processing agreement with you that sets out what we can access, how we protect it and what happens to it when the project ends. This policy doesn't cover that data.",
        ] },
        { title: "How long we keep it", body: [
          ["**Enquiries that don't lead to a project:** up to 24 months after our last contact.",
           "**The form service's copy:** up to three years, unless we delete it sooner. Messages marked as spam are deleted 30 days after being marked.",
           "**Visitor statistics:** up to two years.",
           "**If you become a client:** for as long as the contract lasts, and afterwards for the periods the law requires.",
           "**Technical records:** for the limited period set by our hosting provider."],
        ] },
        { title: "Cookies", body: [
          "This site has no advertising or analytics cookies. It only uses one of its own:",
          ["**NEXT_LOCALE:** remembers the language you choose. It is deleted when you close your browser and is not shared with anyone."],
          "Our visitor statistics work without cookies and store nothing on your device. They can't recognise you from one day to the next. If you turn on \"Do Not Track\" in your browser, we don't count your visit.",
          "The language cookie is only there to show the site in your language, so we don't display a cookie banner. If we ever add other cookies, we will ask for your permission first. You can delete or block cookies in your browser settings.",
        ] },
        { title: "Your rights", body: [
          "You can ask us, free of charge, to:",
          ["give you access to the data we hold about you;", "correct it if it is wrong or incomplete;", "delete it;", "restrict how we use it;", "give it to you, or to another company, in a reusable format;", "stop using it where we rely on our legitimate interest."],
          `Write to ${mail} and tell us what you need. We may ask you to confirm your identity. We will answer within one month. If the request is complex we can extend that by two more months, and we would tell you why within the first month.`,
          `If you think we haven't handled your data properly, you can complain to the Andorran Data Protection Agency (APDA) at ${apda}. If you are in the European Union and its data protection regulation applies to you, you can also contact the authority in your country.`,
        ] },
        { title: "Children", body: ["This site is meant for businesses. We don't knowingly collect data from anyone under 16. If you think a child has sent us their data, tell us and we will delete it."] },
        { title: "Security", body: ["The site uses an encrypted connection, and only the people who need your data to deal with your enquiry have access to it. No system is completely secure, but if something happened that put your rights at high risk, we would let you know."] },
        { title: "Changes to this policy", body: ["If we change this policy, we will publish the new version here with its date."] },
      ],
    },
    terms: {
      title: "Legal notice and terms of use",
      description: "Who runs the Advisorly website and the conditions for using it.",
      intro: "This page says who is behind www.advisorly.tech and sets out the conditions for using it. By using the site you accept them. If you don't agree with them, please don't use it.",
      summary: [
        `This site is run by ADVISORLY, SL, a company registered in Andorra.`,
        `What you read here is general information. Any project has its own written contract.`,
        `The audit is free and doesn't commit you to anything.`,
        `What you tell us stays confidential.`,
        `Andorran law applies.`,
      ],
      sections: [
        { title: "Who runs this site", body: ["As required by Andorra's Law 20/2014 of 16 October on electronic contracting, these are the details of the site's owner:", "company", `Contact: ${mail}.`] },
        { title: "What this site is for", body: [
          "The site presents Advisorly's technology and automation consultancy services and lets you get in touch. Nothing is sold through it and you don't need an account.",
          "What you read here is general information, not a binding offer. The examples use made-up names and figures, and the timescales are what is usual, not a promise.",
          "Any project is governed by its own written proposal or contract, which sets out the work, the price, the timescale, and who owns what is built.",
        ] },
        { title: "The free audit", body: [
          "The audit is a first session of about one hour, in person or online, in which we look at how you work and tell you what we would fix first. It costs nothing and neither side has to go any further.",
          "Our recommendations depend on what you tell us and show us. They are guidance to help you decide, not a guarantee of a particular result.",
        ] },
        { title: "Confidentiality", body: [
          "We keep confidential what you tell us about your business in the form, by email or during the audit. We use it only to advise you and prepare a proposal, and we don't share it with anyone who doesn't need it for that.",
          "This doesn't apply to information that is already public or that the law obliges us to hand over.",
        ] },
        { title: "Using the site properly", body: [
          "You can visit the site freely for any lawful purpose. You must not:",
          ["try to get into our systems without permission, or get round their security;", "disrupt the site, for example by overloading it or introducing harmful code;", "use the form to send spam, false information or unlawful content;", "pretend to be someone else."],
        ] },
        { title: "What you send us", body: ["Make sure the information you send is correct and that you are allowed to share it. Please don't include passwords, or confidential information belonging to someone else."] },
        { title: "Intellectual property", body: ["The texts, design, drawings, code, name and logo on this site belong to ADVISORLY, SL or are used with permission. You can link to the site and quote short extracts if you say where they come from. For any other use, ask us first in writing."] },
        { title: "Availability and accuracy", body: ["We try to keep the site running and up to date, but we can't guarantee that it will always be available or free of errors. We may change it, pause it or take it down without notice."] },
        { title: "Liability", body: [
          "As far as the law allows, we aren't liable for losses caused by the site being unavailable, or by relying on its general information without asking us first.",
          "Nothing here limits liability that can't be limited by law, such as for intentional harm or gross negligence, or the rights you have as a consumer.",
        ] },
        { title: "Links to other sites", body: ["If we link to other websites, we do so for your convenience. We don't control them and aren't responsible for their content or their privacy practices."] },
        { title: "Personal data and cookies", body: ["Our [privacy policy](/privacy) explains how we handle your data and which cookies the site uses."] },
        { title: "Changes and validity", body: ["We may update these terms. The version that applies is the one published here when you use the site. If any part turns out to be invalid, the rest still applies."] },
        { title: "Law and courts", body: ["These terms are governed by the laws of the Principality of Andorra. Any dispute will be decided by the Andorran courts, unless the law gives you, as a consumer, the right to go to others."] },
      ],
    },
  },
  es: {
    privacy: {
      title: "Política de privacidad",
      description: "Qué datos personales recoge Advisorly en esta web, para qué, quién los recibe, cuánto tiempo se conservan y qué derechos tenéis.",
      intro: "Esta política explica qué datos personales recogemos en www.advisorly.tech, para qué los usamos y qué podéis pedirnos que hagamos con ellos. Se rige por la Ley 29/2021, de 28 de octubre, cualificada de protección de datos personales de Andorra (LQPD) y por su reglamento de aplicación, el Decreto 391/2022.",
      summary: [
        `Usamos los datos que nos enviáis para responderos y preparar lo que nos pidáis.`,
        `No vendemos vuestros datos ni os enviamos publicidad.`,
        `Contamos las visitas sin cookies. La única cookie de la web recuerda vuestro idioma.`,
        `Podéis pedirnos en cualquier momento ver, corregir o eliminar vuestros datos, en ${mail}.`,
      ],
      sections: [
        { title: "Quién es responsable de vuestros datos", body: ["El responsable del tratamiento es:", "company", `Para cualquier cuestión sobre vuestros datos, escribid a ${mail}.`] },
        { title: "Qué datos recogemos", body: [
          [
            "**Cuando usáis el formulario de contacto:** el nombre y el correo electrónico, que necesitamos para responder. Si queréis indicarlos, también el nombre del negocio, el teléfono, el problema principal y el mensaje.",
            "**Cuando nos escribís por correo:** vuestra dirección y lo que nos contéis.",
            "**Cuando visitáis la web:** nuestro proveedor de alojamiento registra datos técnicos, como la dirección IP, el navegador y la hora de la visita. Al enviar el formulario, el servicio que lo gestiona también registra la dirección IP, el navegador, la hora y la página de procedencia.",
            "**Estadísticas de visitas:** qué páginas se visitan, dónde se hace clic, la página de procedencia y el tipo de navegador y dispositivo. La dirección IP se usa un momento para contar las visitas y no se guarda con las estadísticas. Lo que escribís en el formulario nunca se incluye.",
          ],
          "Os pedimos que no enviéis por el formulario información sensible, como datos de salud, ni datos personales de otras personas.",
        ] },
        { title: "Para qué los usamos y con qué base legal", body: [
          ["**Para responder a vuestra consulta y preparar la auditoría o la propuesta que pidáis.** Base: medidas previas a un contrato, a petición vuestra (artículo 6.1.b de la LQPD).",
           "**Para mantener seguros la web y el formulario y bloquear el correo no deseado.** Base: nuestro interés legítimo en protegerlos (artículo 6.1.f).",
           "**Para entender cómo se usa la web y mejorarla.** Base: nuestro interés legítimo en tener una web que funcione bien (artículo 6.1.f).",
           "**Para conservar un registro de las consultas y defendernos ante posibles reclamaciones.** Base: nuestro interés legítimo en disponer de ese registro (artículo 6.1.f).",
           "**Para cumplir nuestras obligaciones legales**, cuando la ley lo exija (artículo 6.1.c)."],
          "No usamos vuestros datos para enviar publicidad, ni para tomar decisiones automatizadas o elaborar perfiles.",
        ] },
        { title: "Quién los recibe", body: [
          "No vendemos vuestros datos. Estas empresas los tratan por encargo nuestro para que la web funcione:",
          [`**${w3f}**: recibe el formulario y lo reenvía a nuestro correo. También recurre a sus propios proveedores, incluidos servicios que detectan el correo no deseado.`,
           "**[PostHog](https://posthog.com/privacy)**: elabora nuestras estadísticas de visitas.",
           "**Nuestro proveedor de correo electrónico**: almacena los mensajes que recibimos.",
           "**Nuestro proveedor de alojamiento**: publica la web y guarda sus registros técnicos."],
          "También es posible que tengamos que facilitar datos a autoridades o tribunales cuando la ley lo exija.",
        ] },
        { title: "Transferencias fuera de Andorra", body: [
          "Algunos de estos proveedores trabajan fuera de Andorra. Web3Forms opera desde la India y usa servidores en varias regiones. La India no cuenta con una decisión que reconozca que su protección de datos es equivalente a la de Andorra.",
          "PostHog guarda nuestras estadísticas de visitas en Alemania, en la Unión Europea. Su personal y sus proveedores pueden estar en otros países, y su contrato de tratamiento de datos cubre esas transferencias.",
          "Enviamos los datos del formulario a Web3Forms porque es necesario para atender la petición que nos hacéis (artículo 45 de la LQPD). Además, Web3Forms ofrece un contrato de tratamiento de datos que incluye las cláusulas contractuales tipo de la Comisión Europea.",
          `Si preferís que vuestros datos no pasen por el formulario, escribidnos directamente a ${mail}.`,
        ] },
        { title: "Cuando un proyecto incluye datos de vuestros clientes o de vuestro equipo", body: [
          "Si nuestro trabajo implica tratar datos personales que pertenecen a vuestro negocio, como las reservas de los clientes o los turnos del equipo, vosotros decidís para qué se usan y nosotros los tratamos solo según vuestras instrucciones.",
          "Antes de empezar firmamos con vosotros un contrato de encargo de tratamiento que indica a qué podemos acceder, cómo lo protegemos y qué ocurre con los datos cuando acaba el proyecto. Esta política no cubre esos datos.",
        ] },
        { title: "Cuánto tiempo los conservamos", body: [
          ["**Consultas que no acaban en un proyecto:** hasta 24 meses después del último contacto.",
           "**La copia del servicio de formularios:** hasta tres años, salvo que la eliminemos antes. Los mensajes marcados como no deseados se eliminan 30 días después de marcarlos.",
           "**Estadísticas de visitas:** hasta dos años.",
           "**Si os convertís en clientes:** mientras dure el contrato y, después, durante los plazos que exija la ley.",
           "**Registros técnicos:** durante el periodo limitado que fija nuestro proveedor de alojamiento."],
        ] },
        { title: "Cookies", body: [
          "Esta web no tiene cookies de publicidad ni de análisis. Solo usa una propia:",
          ["**NEXT_LOCALE:** recuerda el idioma que elegís. Se elimina al cerrar el navegador y no se comparte con nadie."],
          "Nuestras estadísticas de visitas funcionan sin cookies y no guardan nada en vuestro dispositivo. No pueden reconoceros de un día para otro. Si activáis la opción «No rastrear» del navegador, no contamos vuestra visita.",
          "La cookie de idioma solo sirve para mostrar la web en vuestro idioma y por eso no mostramos un aviso de cookies. Si algún día añadimos otras, os pediremos permiso antes. Podéis borrar o bloquear las cookies en los ajustes del navegador.",
        ] },
        { title: "Vuestros derechos", body: [
          "Podéis pedirnos, de forma gratuita:",
          ["acceder a los datos que tenemos sobre vosotros;", "corregirlos si son erróneos o están incompletos;", "suprimirlos;", "limitar el uso que hacemos de ellos;", "recibirlos, o que los reciba otra empresa, en un formato reutilizable;", "que dejemos de usarlos cuando nos basemos en nuestro interés legítimo."],
          `Escribid a ${mail} y decidnos qué necesitáis. Es posible que os pidamos confirmar vuestra identidad. Responderemos en el plazo de un mes. Si la petición es compleja, podemos ampliarlo dos meses más, y os explicaríamos el motivo dentro del primer mes.`,
          `Si creéis que no hemos tratado bien vuestros datos, podéis reclamar ante la Agencia Andorrana de Protección de Datos (APDA) en ${apda}. Si estáis en la Unión Europea y se os aplica su reglamento de protección de datos, también podéis acudir a la autoridad de vuestro país.`,
        ] },
        { title: "Menores", body: ["Esta web se dirige a empresas. No recogemos a sabiendas datos de menores de 16 años. Si creéis que un menor nos ha enviado sus datos, avisadnos y los eliminaremos."] },
        { title: "Seguridad", body: ["La web usa una conexión cifrada y solo acceden a vuestros datos las personas que los necesitan para atender la consulta. Ningún sistema es completamente seguro, pero si ocurriera algo que pusiera en alto riesgo vuestros derechos, os lo comunicaríamos."] },
        { title: "Cambios en esta política", body: ["Si cambiamos esta política, publicaremos aquí la nueva versión con su fecha."] },
      ],
    },
    terms: {
      title: "Aviso legal y condiciones de uso",
      description: "Quién está detrás de la web de Advisorly y en qué condiciones se puede usar.",
      intro: "Esta página indica quién está detrás de www.advisorly.tech y recoge las condiciones para usarla. Al usar la web, las aceptáis. Si no estáis de acuerdo, os pedimos que no la uséis.",
      summary: [
        `El titular de esta web es ADVISORLY, SL, una sociedad registrada en Andorra.`,
        `Lo que leéis aquí es información general. Cada proyecto tiene su propio contrato por escrito.`,
        `La auditoría es gratuita y no os compromete a nada.`,
        `Lo que nos contéis es confidencial.`,
        `Se aplica la ley andorrana.`,
      ],
      sections: [
        { title: "Quién es el titular de esta web", body: ["Tal como exige la Ley 20/2014, de 16 de octubre, reguladora de la contratación electrónica de Andorra, estos son los datos del titular:", "company", `Contacto: ${mail}.`] },
        { title: "Para qué sirve esta web", body: [
          "La web presenta los servicios de consultoría de tecnología y automatización de Advisorly y permite contactar con nosotros. No se vende nada a través de ella y no hace falta ninguna cuenta.",
          "Lo que leéis aquí es información general, no una oferta vinculante. Los ejemplos usan nombres y cifras inventados, y los plazos son los habituales, no una promesa.",
          "Cada proyecto se rige por su propia propuesta o contrato por escrito, que recoge el trabajo, el precio, los plazos y a quién pertenece lo que se construye.",
        ] },
        { title: "La auditoría gratuita", body: [
          "La auditoría es una primera sesión de aproximadamente una hora, en persona o en línea, en la que vemos cómo trabajáis y os decimos qué arreglaríamos primero. No cuesta nada y ninguna de las partes está obligada a continuar.",
          "Nuestras recomendaciones dependen de lo que nos contéis y nos enseñéis. Son una orientación para ayudaros a decidir, no la garantía de un resultado concreto.",
        ] },
        { title: "Confidencialidad", body: [
          "Mantenemos en confidencialidad lo que nos contéis sobre vuestro negocio en el formulario, por correo o durante la auditoría. Lo usamos solo para asesoraros y preparar una propuesta, y no lo compartimos con nadie que no lo necesite para ello.",
          "Esto no se aplica a la información que ya sea pública o que la ley nos obligue a entregar.",
        ] },
        { title: "Uso correcto de la web", body: [
          "Podéis visitar la web libremente con cualquier fin lícito. No está permitido:",
          ["intentar entrar en nuestros sistemas sin permiso o eludir su seguridad;", "perturbar el funcionamiento de la web, por ejemplo sobrecargándola o introduciendo código dañino;", "usar el formulario para enviar correo no deseado, información falsa o contenido ilícito;", "hacerse pasar por otra persona."],
        ] },
        { title: "Lo que nos enviáis", body: ["Aseguraos de que la información que enviáis es correcta y de que podéis compartirla. No incluyáis contraseñas ni información confidencial de terceros."] },
        { title: "Propiedad intelectual", body: ["Los textos, el diseño, los dibujos, el código, el nombre y el logotipo de esta web son de ADVISORLY, SL o se usan con permiso. Podéis enlazar la web y citar fragmentos breves si indicáis la fuente. Para cualquier otro uso, pedidnos antes permiso por escrito."] },
        { title: "Disponibilidad y exactitud", body: ["Intentamos que la web funcione y esté al día, pero no podemos garantizar que esté siempre disponible ni libre de errores. Podemos cambiarla, interrumpirla o retirarla sin previo aviso."] },
        { title: "Responsabilidad", body: [
          "En la medida en que la ley lo permite, no respondemos de las pérdidas derivadas de que la web no esté disponible o de confiar en su información general sin consultarnos antes.",
          "Nada de lo anterior limita la responsabilidad que la ley no permite limitar, como la derivada de dolo o culpa grave, ni los derechos que tengáis como consumidores.",
        ] },
        { title: "Enlaces a otras webs", body: ["Si enlazamos a otras webs, lo hacemos para vuestra comodidad. No las controlamos ni respondemos de su contenido o de sus prácticas de privacidad."] },
        { title: "Datos personales y cookies", body: ["Nuestra [política de privacidad](/privacy) explica cómo tratamos vuestros datos y qué cookies usa la web."] },
        { title: "Cambios y validez", body: ["Podemos actualizar estas condiciones. Se aplica la versión publicada aquí cuando usáis la web. Si alguna parte resultara no ser válida, el resto sigue siendo aplicable."] },
        { title: "Ley y tribunales", body: ["Estas condiciones se rigen por las leyes del Principado de Andorra. Cualquier conflicto lo resolverán los tribunales andorranos, salvo que la ley os dé derecho, como consumidores, a acudir a otros."] },
      ],
    },
  },
  ca: {
    privacy: {
      title: "Política de privacitat",
      description: "Quines dades personals recull Advisorly en aquest web, per a què, qui les rep, quant de temps es conserven i quins drets teniu.",
      intro: "Aquesta política explica quines dades personals recollim a www.advisorly.tech, per a què les fem servir i què ens podeu demanar que en fem. Es regeix per la Llei 29/2021, del 28 d'octubre, qualificada de protecció de dades personals (LQPD) i pel seu reglament d'aplicació, el Decret 391/2022.",
      summary: [
        `Fem servir les dades que ens envieu per respondre-us i preparar el que ens demaneu.`,
        `No venem les vostres dades ni us enviem publicitat.`,
        `Comptem les visites sense galetes. L'única galeta del web recorda el vostre idioma.`,
        `Ens podeu demanar en qualsevol moment veure, corregir o eliminar les vostres dades, a ${mail}.`,
      ],
      sections: [
        { title: "Qui és responsable de les vostres dades", body: ["El responsable del tractament és:", "company", `Per a qualsevol qüestió sobre les vostres dades, escriviu a ${mail}.`] },
        { title: "Quines dades recollim", body: [
          [
            "**Quan feu servir el formulari de contacte:** el nom i el correu electrònic, que necessitem per respondre. Si els voleu indicar, també el nom del negoci, el telèfon, el problema principal i el missatge.",
            "**Quan ens escriviu per correu:** la vostra adreça i el que ens expliqueu.",
            "**Quan visiteu el web:** el nostre proveïdor d'allotjament registra dades tècniques, com l'adreça IP, el navegador i l'hora de la visita. Quan envieu el formulari, el servei que el gestiona també registra l'adreça IP, el navegador, l'hora i la pàgina de procedència.",
            "**Estadístiques de visites:** quines pàgines es visiten, on es fa clic, la pàgina de procedència i el tipus de navegador i dispositiu. L'adreça IP es fa servir un moment per comptar les visites i no es desa amb les estadístiques. El que escriviu al formulari no s'hi inclou mai.",
          ],
          "Us demanem que no envieu pel formulari informació sensible, com ara dades de salut, ni dades personals d'altres persones.",
        ] },
        { title: "Per a què les fem servir i amb quina base legal", body: [
          ["**Per respondre la vostra consulta i preparar l'auditoria o la proposta que demaneu.** Base: mesures prèvies a un contracte, a petició vostra (article 6.1.b de la LQPD).",
           "**Per mantenir segurs el web i el formulari i bloquejar el correu brossa.** Base: el nostre interès legítim a protegir-los (article 6.1.f).",
           "**Per entendre com es fa servir el web i millorar-lo.** Base: el nostre interès legítim a tenir un web que funcioni bé (article 6.1.f).",
           "**Per conservar un registre de les consultes i defensar-nos davant de possibles reclamacions.** Base: el nostre interès legítim a disposar d'aquest registre (article 6.1.f).",
           "**Per complir les nostres obligacions legals**, quan la llei ho exigeixi (article 6.1.c)."],
          "No fem servir les vostres dades per enviar publicitat, ni per prendre decisions automatitzades o elaborar perfils.",
        ] },
        { title: "Qui les rep", body: [
          "No venem les vostres dades. Aquestes empreses les tracten per encàrrec nostre perquè el web funcioni:",
          [`**${w3f}**: rep el formulari i el reenvia al nostre correu. També recorre als seus propis proveïdors, inclosos serveis que detecten el correu brossa.`,
           "**[PostHog](https://posthog.com/privacy)**: elabora les nostres estadístiques de visites.",
           "**El nostre proveïdor de correu electrònic**: emmagatzema els missatges que rebem.",
           "**El nostre proveïdor d'allotjament**: publica el web i en guarda els registres tècnics."],
          "També és possible que hàgim de facilitar dades a autoritats o tribunals quan la llei ho exigeixi.",
        ] },
        { title: "Transferències fora d'Andorra", body: [
          "Alguns d'aquests proveïdors treballen fora d'Andorra. Web3Forms opera des de l'Índia i fa servir servidors en diverses regions. L'Índia no té cap decisió que reconegui que la seva protecció de dades és equivalent a la d'Andorra.",
          "PostHog desa les nostres estadístiques de visites a Alemanya, a la Unió Europea. El seu personal i els seus proveïdors poden ser en altres països, i el seu contracte de tractament de dades cobreix aquestes transferències.",
          "Enviem les dades del formulari a Web3Forms perquè és necessari per atendre la petició que ens feu (article 45 de la LQPD). A més, Web3Forms ofereix un contracte de tractament de dades que inclou les clàusules contractuals tipus de la Comissió Europea.",
          `Si preferiu que les vostres dades no passin pel formulari, escriviu-nos directament a ${mail}.`,
        ] },
        { title: "Quan un projecte inclou dades dels vostres clients o del vostre equip", body: [
          "Si la nostra feina implica tractar dades personals que pertanyen al vostre negoci, com les reserves dels clients o els torns de l'equip, vosaltres decidiu per a què es fan servir i nosaltres les tractem només segons les vostres instruccions.",
          "Abans de començar signem amb vosaltres un contracte d'encàrrec de tractament que indica a què podem accedir, com ho protegim i què passa amb les dades quan s'acaba el projecte. Aquesta política no cobreix aquestes dades.",
        ] },
        { title: "Quant de temps les conservem", body: [
          ["**Consultes que no acaben en un projecte:** fins a 24 mesos després de l'últim contacte.",
           "**La còpia del servei de formularis:** fins a tres anys, llevat que l'eliminem abans. Els missatges marcats com a brossa s'eliminen 30 dies després de marcar-los.",
           "**Estadístiques de visites:** fins a dos anys.",
           "**Si us feu clients:** mentre duri el contracte i, després, durant els terminis que exigeixi la llei.",
           "**Registres tècnics:** durant el període limitat que fixa el nostre proveïdor d'allotjament."],
        ] },
        { title: "Galetes", body: [
          "Aquest web no té galetes de publicitat ni d'anàlisi. Només en fa servir una de pròpia:",
          ["**NEXT_LOCALE:** recorda l'idioma que trieu. S'elimina quan tanqueu el navegador i no es comparteix amb ningú."],
          "Les nostres estadístiques de visites funcionen sense galetes i no desen res al vostre dispositiu. No us poden reconèixer d'un dia per l'altre. Si activeu l'opció «No fer seguiment» del navegador, no comptem la vostra visita.",
          "La galeta d'idioma només serveix per mostrar el web en el vostre idioma i per això no mostrem cap avís de galetes. Si algun dia n'afegim d'altres, us demanarem permís abans. Podeu esborrar o bloquejar les galetes a la configuració del navegador.",
        ] },
        { title: "Els vostres drets", body: [
          "Ens podeu demanar, de manera gratuïta:",
          ["accedir a les dades que tenim sobre vosaltres;", "corregir-les si són errònies o incompletes;", "suprimir-les;", "limitar l'ús que en fem;", "rebre-les, o que les rebi una altra empresa, en un format reutilitzable;", "que deixem de fer-les servir quan ens basem en el nostre interès legítim."],
          `Escriviu a ${mail} i digueu-nos què necessiteu. És possible que us demanem que confirmeu la vostra identitat. Respondrem en el termini d'un mes. Si la petició és complexa, el podem ampliar dos mesos més, i us n'explicaríem el motiu dins del primer mes.`,
          `Si creieu que no hem tractat bé les vostres dades, podeu presentar una reclamació a l'Agència Andorrana de Protecció de Dades (APDA), a ${apda}. Si sou a la Unió Europea i se us aplica el seu reglament de protecció de dades, també podeu acudir a l'autoritat del vostre país.`,
        ] },
        { title: "Menors", body: ["Aquest web s'adreça a empreses. No recollim conscientment dades de menors de 16 anys. Si creieu que un menor ens ha enviat les seves dades, aviseu-nos i les eliminarem."] },
        { title: "Seguretat", body: ["El web fa servir una connexió xifrada i només accedeixen a les vostres dades les persones que les necessiten per atendre la consulta. Cap sistema és completament segur, però si passés alguna cosa que posés en alt risc els vostres drets, us ho comunicaríem."] },
        { title: "Canvis en aquesta política", body: ["Si canviem aquesta política, en publicarem aquí la nova versió amb la data."] },
      ],
    },
    terms: {
      title: "Avís legal i condicions d'ús",
      description: "Qui hi ha darrere del web d'Advisorly i en quines condicions es pot fer servir.",
      intro: "Aquesta pàgina indica qui hi ha darrere de www.advisorly.tech i recull les condicions per fer-lo servir. Quan feu servir el web, les accepteu. Si no hi esteu d'acord, us demanem que no el feu servir.",
      summary: [
        `El titular d'aquest web és ADVISORLY, SL, una societat registrada a Andorra.`,
        `El que hi llegiu és informació general. Cada projecte té el seu propi contracte per escrit.`,
        `L'auditoria és gratuïta i no us compromet a res.`,
        `El que ens expliqueu és confidencial.`,
        `S'aplica la llei andorrana.`,
      ],
      sections: [
        { title: "Qui és el titular d'aquest web", body: ["Tal com exigeix la Llei 20/2014, del 16 d'octubre, reguladora de la contractació electrònica, aquestes són les dades del titular:", "company", `Contacte: ${mail}.`] },
        { title: "Per a què serveix aquest web", body: [
          "El web presenta els serveis de consultoria de tecnologia i automatització d'Advisorly i permet contactar amb nosaltres. No s'hi ven res i no cal cap compte.",
          "El que hi llegiu és informació general, no una oferta vinculant. Els exemples fan servir noms i xifres inventats, i els terminis són els habituals, no una promesa.",
          "Cada projecte es regeix per la seva pròpia proposta o contracte per escrit, que recull la feina, el preu, els terminis i a qui pertany el que es construeix.",
        ] },
        { title: "L'auditoria gratuïta", body: [
          "L'auditoria és una primera sessió d'aproximadament una hora, en persona o en línia, en què veiem com treballeu i us diem què arreglaríem primer. No costa res i cap de les parts està obligada a continuar.",
          "Les nostres recomanacions depenen del que ens expliqueu i ens ensenyeu. Són una orientació per ajudar-vos a decidir, no la garantia d'un resultat concret.",
        ] },
        { title: "Confidencialitat", body: [
          "Mantenim en confidencialitat el que ens expliqueu sobre el vostre negoci al formulari, per correu o durant l'auditoria. Ho fem servir només per assessorar-vos i preparar una proposta, i no ho compartim amb ningú que no ho necessiti per a això.",
          "Això no s'aplica a la informació que ja sigui pública o que la llei ens obligui a lliurar.",
        ] },
        { title: "Ús correcte del web", body: [
          "Podeu visitar el web lliurement amb qualsevol finalitat lícita. No es permet:",
          ["intentar entrar als nostres sistemes sense permís o eludir-ne la seguretat;", "pertorbar el funcionament del web, per exemple sobrecarregant-lo o introduint-hi codi nociu;", "fer servir el formulari per enviar correu brossa, informació falsa o contingut il·lícit;", "fer-se passar per una altra persona."],
        ] },
        { title: "El que ens envieu", body: ["Assegureu-vos que la informació que envieu és correcta i que la podeu compartir. No hi inclogueu contrasenyes ni informació confidencial de tercers."] },
        { title: "Propietat intel·lectual", body: ["Els textos, el disseny, els dibuixos, el codi, el nom i el logotip d'aquest web són d'ADVISORLY, SL o es fan servir amb permís. Podeu enllaçar el web i citar-ne fragments breus si n'indiqueu la font. Per a qualsevol altre ús, demaneu-nos abans permís per escrit."] },
        { title: "Disponibilitat i exactitud", body: ["Intentem que el web funcioni i estigui al dia, però no podem garantir que estigui sempre disponible ni lliure d'errors. El podem canviar, interrompre o retirar sense avís previ."] },
        { title: "Responsabilitat", body: [
          "En la mesura que la llei ho permet, no responem de les pèrdues derivades del fet que el web no estigui disponible o de confiar en la seva informació general sense consultar-nos abans.",
          "Res del que s'ha dit no limita la responsabilitat que la llei no permet limitar, com la derivada de dol o culpa greu, ni els drets que tingueu com a consumidors.",
        ] },
        { title: "Enllaços a altres webs", body: ["Si enllacem a altres webs, ho fem per a la vostra comoditat. No els controlem ni responem del seu contingut o de les seves pràctiques de privacitat."] },
        { title: "Dades personals i galetes", body: ["La nostra [política de privacitat](/privacy) explica com tractem les vostres dades i quines galetes fa servir el web."] },
        { title: "Canvis i validesa", body: ["Podem actualitzar aquestes condicions. S'aplica la versió publicada aquí quan feu servir el web. Si alguna part resultés no ser vàlida, la resta continua sent aplicable."] },
        { title: "Llei i tribunals", body: ["Aquestes condicions es regeixen per les lleis del Principat d'Andorra. Qualsevol conflicte el resoldran els tribunals andorrans, llevat que la llei us doni dret, com a consumidors, a acudir a d'altres."] },
      ],
    },
  },
};
