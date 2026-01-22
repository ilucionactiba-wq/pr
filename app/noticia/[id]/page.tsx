import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Calendar, Tag } from "lucide-react"

const venezuelaImages = [
  "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?w=1200&q=80",
  "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=1200&q=80",
  "https://images.unsplash.com/photo-1561998287-d3c1a0f0c55c?w=1200&q=80",
  "https://images.unsplash.com/photo-1518639192441-8fce0a366e2e?w=1200&q=80",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
]

const allNews: Record<string, {
  title: string
  excerpt: string
  content: string
  date: string
  category: string
  imageUrl: string
}> = {
  "venezuela-libre-transicion": {
    title: "Venezuela inicia nueva era democrática: El pueblo celebra el fin de la dictadura",
    excerpt: "Millones de venezolanos salen a las calles para celebrar el histórico momento de transición hacia la libertad y la democracia plena.",
    content: `En un momento histórico que quedará grabado en la memoria colectiva del pueblo venezolano, millones de ciudadanos han salido a las calles de todo el país para celebrar el inicio de una nueva era democrática.

**Contexto para lectores internacionales:**

Venezuela, un país sudamericano con las mayores reservas de petróleo del mundo, experimentó un deterioro democrático progresivo desde 1999. Lo que comenzó como un proyecto político popular se transformó gradualmente en un régimen autoritario caracterizado por la persecución a opositores, control de medios, elecciones cuestionadas y una crisis humanitaria que provocó la emigración de más de 7 millones de personas (aproximadamente el 25% de la población).

**Un día para la historia:**

Desde Caracas hasta Maracaibo, desde Valencia hasta Mérida, las plazas y avenidas se llenaron de venezolanos portando banderas tricolor, cantando el himno nacional y abrazándose entre lágrimas de alegría. Es el fin de años de represión y el comienzo de la esperanza.

**Reacciones nacionales:**

- Líderes de la oposición democrática llamaron a la unidad nacional
- Organizaciones civiles celebran el triunfo de la resistencia pacífica
- Familias separadas por el exilio expresan su deseo de reunirse pronto
- Jóvenes que nunca conocieron la democracia plena miran al futuro con esperanza

**Compromiso con el futuro:**

El proceso de transición se llevará a cabo de manera pacífica y ordenada, garantizando los derechos de todos los venezolanos. La comunidad internacional ha expresado su apoyo y disposición para acompañar este histórico proceso.

Venezuela despierta a un nuevo amanecer, uno donde la libertad, la justicia y la democracia serán los pilares de la reconstrucción nacional.`,
    date: "22 Enero 2026",
    category: "Libertad",
    imageUrl: venezuelaImages[0],
  },
  "economia-libre-recuperacion": {
    title: "Plan de recuperación económica promete devolver la prosperidad a Venezuela",
    excerpt: "El nuevo gobierno de transición anuncia medidas para reactivar la economía, atraer inversiones y combatir la inflación.",
    content: `El gobierno de transición ha presentado un ambicioso plan de recuperación económica que busca devolver la prosperidad al pueblo venezolano después de años de crisis.

**Contexto para lectores internacionales:**

Venezuela sufrió una de las peores crisis económicas de la historia moderna en tiempos de paz. El PIB se contrajo más del 75% entre 2013 y 2021, la inflación alcanzó millones por ciento anualmente, y el salario mínimo llegó a valer menos de 5 dólares mensuales. La combinación de políticas económicas fallidas, corrupción masiva, caída de la producción petrolera y sanciones internacionales devastó una economía que en los años 70 era la más próspera de América Latina.

**Pilares del plan:**

**Estabilización monetaria:**
- Control efectivo de la inflación mediante políticas responsables
- Fortalecimiento del bolívar con respaldo real
- Transparencia en las cifras económicas

**Apertura económica:**
- Eliminación de controles que ahogaban la producción nacional
- Incentivos para emprendedores y pequeñas empresas
- Marco legal claro para inversiones extranjeras

**Reconstrucción productiva:**
- Reactivación del aparato industrial paralizado
- Apoyo al sector agrícola para garantizar soberanía alimentaria
- Modernización de la infraestructura petrolera

**Expectativas:**

Economistas internacionales han calificado el plan como realista y bien estructurado. Se espera que en los próximos 18 meses se observen mejoras significativas en el poder adquisitivo de los venezolanos.`,
    date: "22 Enero 2026",
    category: "Economía",
    imageUrl: venezuelaImages[1],
  },
  "empresas-regresan-venezuela": {
    title: "Empresas internacionales anuncian su regreso a Venezuela",
    excerpt: "Con el cambio político, multinacionales confirman planes de reinversión en el país sudamericano.",
    content: `Importantes empresas internacionales que abandonaron Venezuela durante los años de crisis han anunciado sus planes de retorno, generando expectativas de empleo y desarrollo.

**Contexto para lectores internacionales:**

Durante las últimas dos décadas, cientos de empresas multinacionales abandonaron Venezuela debido a expropiaciones forzosas, controles de precios que hacían inviables sus operaciones, restricciones cambiarias que impedían repatriar ganancias, e inseguridad jurídica generalizada. Marcas como Ford, General Motors, Kellogg's, Pepsi y muchas otras cerraron operaciones, dejando miles de desempleados y agravando la escasez de productos.

**Sectores con mayor interés:**

- Automotriz: Fabricantes planean reactivar plantas de ensamblaje
- Alimentos: Procesadoras y distribuidoras evalúan operaciones
- Tecnología: Empresas de telecomunicaciones ampliarán servicios
- Retail: Cadenas comerciales estudian nuevas aperturas

**Inversiones anunciadas:**

Se estima que las inversiones comprometidas para los próximos dos años superan los 5.000 millones de dólares, lo que generaría más de 100.000 empleos directos.

**Condiciones para el retorno:**

Las empresas han destacado la importancia de:
- Seguridad jurídica para sus inversiones
- Respeto a la propiedad privada
- Estabilidad política y económica
- Acceso a divisas para importaciones

El gobierno de transición ha garantizado un marco legal favorable y transparente para todas las inversiones.`,
    date: "21 Enero 2026",
    category: "Economía",
    imageUrl: venezuelaImages[2],
  },
  "diaspora-retorno-venezuela": {
    title: "Programa de retorno facilita la vuelta de millones de venezolanos",
    excerpt: "El gobierno de transición lanza iniciativas para que los emigrantes puedan regresar y reconstruir el país.",
    content: `Más de 7 millones de venezolanos emigraron durante los años de crisis. Ahora, un programa integral busca facilitar su retorno a la patria que tanto extrañan.

**Contexto para lectores internacionales:**

La diáspora venezolana es una de las mayores crisis migratorias del mundo, comparable solo con la de Siria. Más de 7.7 millones de personas (según ACNUR) abandonaron el país huyendo de la pobreza, la violencia y la falta de oportunidades. La mayoría se estableció en Colombia, Perú, Chile, Ecuador, Brasil, España y Estados Unidos. Médicos, ingenieros, profesores y profesionales de todas las áreas tuvieron que reinventarse en el exterior, muchos trabajando en oficios muy por debajo de su formación.

**Programa "Volver a Casa":**

El gobierno de transición ha lanzado este programa que incluye:
- Vuelos subsidiados desde principales destinos de la diáspora
- Apoyo para revalidación de títulos profesionales
- Créditos blandos para emprendimientos
- Acceso prioritario a programas de vivienda

**Testimonios:**

Familias separadas durante años expresan su emoción ante la posibilidad de reunirse. Profesionales que ejercían oficios distintos a su formación en el exterior ven la oportunidad de aportar sus conocimientos a la reconstrucción nacional.

**Cifras esperadas:**

Se estima que en el primer año podrían retornar más de 500.000 venezolanos, trayendo consigo experiencia, ahorros y nuevas ideas que contribuirán al desarrollo del país.

El programa también contempla apoyo psicológico para la readaptación, reconociendo el trauma del desarraigo vivido por tantas familias.`,
    date: "21 Enero 2026",
    category: "Economía",
    imageUrl: venezuelaImages[3],
  },
  "elecciones-libres-anunciadas": {
    title: "Se convocan elecciones libres y transparentes para los próximos meses",
    excerpt: "La comunidad internacional supervisará los comicios que devolverán la soberanía al pueblo venezolano.",
    content: `En un paso fundamental hacia la restauración democrática, se han convocado elecciones libres, justas y transparentes que permitirán al pueblo venezolano elegir a sus representantes.

**Contexto para lectores internacionales:**

Las elecciones en Venezuela fueron sistemáticamente cuestionadas durante años. El régimen utilizó tácticas como inhabilitación de candidatos opositores, control del Consejo Nacional Electoral, ventajismo en medios de comunicación, compra de votos, y manipulación de resultados. En 2024, la oposición ganó las elecciones presidenciales con amplio margen según actas ciudadanas, pero el gobierno desconoció los resultados, generando protestas masivas y mayor aislamiento internacional.

**Garantías electorales:**

- Registro electoral auditado y actualizado
- Observación internacional de la ONU, OEA y Unión Europea
- Acceso equitativo a medios de comunicación para todos los candidatos
- Conteo público y verificable de votos

**Calendario electoral:**

Las elecciones se realizarán en un plazo de 6 meses, tiempo necesario para garantizar un proceso impecable. Se elegirán:
- Presidente de la República
- Diputados a la Asamblea Nacional
- Gobernadores y alcaldes

**Participación ciudadana:**

Se espera la participación histórica de millones de venezolanos, incluyendo aquellos en el exterior que podrán ejercer su derecho al voto en consulados y embajadas.

Por primera vez en años, los venezolanos podrán elegir libremente su destino.`,
    date: "22 Enero 2026",
    category: "Democracia",
    imageUrl: venezuelaImages[4],
  },
  "presos-politicos-liberados": {
    title: "Todos los presos políticos son liberados en jornada histórica",
    excerpt: "Familias se reúnen con sus seres queridos tras años de encarcelamiento injusto por motivos políticos.",
    content: `En escenas que conmovieron a todo el país, cientos de presos políticos fueron liberados y pudieron abrazar a sus familias después de años de separación injusta.

**Contexto para lectores internacionales:**

Organizaciones como Foro Penal documentaron más de 15.000 detenciones arbitrarias en Venezuela desde 2014. Cientos de personas permanecieron encarceladas durante años sin juicio justo, acusadas de "terrorismo" o "traición" por participar en protestas o simplemente expresar opiniones críticas en redes sociales. Casos emblemáticos como el de Leopoldo López, Juan Requesens y muchos otros captaron atención internacional. La ONU y organizaciones de derechos humanos denunciaron repetidamente torturas y tratos crueles en centros de detención.

**Liberaciones:**

Desde las primeras horas de la mañana, las puertas de los centros de detención se abrieron para dejar salir a:
- Dirigentes políticos encarcelados por su oposición al régimen
- Periodistas detenidos por informar la verdad
- Estudiantes arrestados en protestas pacíficas
- Militares que se negaron a reprimir al pueblo

**Testimonios conmovedores:**

"Nunca perdí la esperanza de ver este día", declaró entre lágrimas un dirigente estudiantil detenido hace cuatro años. Las imágenes de padres abrazando a hijos, esposos reuniéndose con sus familias, recorrieron el mundo entero.

**Compromiso con la justicia:**

El gobierno de transición ha anunciado que se investigarán todas las detenciones arbitrarias y se garantizará reparación a las víctimas de persecución política.

La libertad ha vuelto a Venezuela.`,
    date: "20 Enero 2026",
    category: "Libertad",
    imageUrl: venezuelaImages[5],
  },
  "libertad-prensa-restaurada": {
    title: "Se restituye la libertad de prensa y expresión en todo el territorio",
    excerpt: "Medios de comunicación independientes vuelven a operar libremente después de años de censura.",
    content: `Los medios de comunicación venezolanos vuelven a respirar libertad. Después de años de censura, cierres forzados y persecución a periodistas, la libertad de expresión ha sido restaurada.

**Contexto para lectores internacionales:**

Venezuela pasó de tener una prensa vibrante y plural a ser uno de los países con menor libertad de expresión en América. El gobierno cerró más de 100 medios de comunicación, incluyendo canales de TV como RCTV, periódicos como El Nacional, y decenas de emisoras de radio. Periodistas fueron encarcelados, exiliados o asesinados. Las redes sociales se convirtieron en el último refugio informativo, aunque también fueron objeto de censura y bloqueos. Organizaciones como Reporteros Sin Fronteras ubicaron a Venezuela entre los peores países para ejercer el periodismo.

**Medidas inmediatas:**

- Reapertura de medios cerrados por el régimen anterior
- Devolución de equipos confiscados
- Garantías legales para el ejercicio periodístico
- Eliminación de la censura previa

**Medios que regresan:**

Canales de televisión, emisoras de radio y periódicos que fueron silenciados anuncian su regreso. Periodistas exiliados preparan su retorno para informar desde su tierra.

**Compromiso con la verdad:**

"Ahora podremos contar la historia completa de lo que vivió Venezuela", expresó el director de un diario censurado. Los archivos de lo ocurrido durante la dictadura serán documentados para que la historia no se repita.

**Nuevo marco legal:**

Se trabaja en una ley de medios que garantice la pluralidad informativa y proteja el derecho de los ciudadanos a estar informados con veracidad.`,
    date: "19 Enero 2026",
    category: "Libertad",
    imageUrl: venezuelaImages[0],
  },
  "comunidad-internacional-apoyo": {
    title: "La comunidad internacional reconoce y apoya el proceso de transición democrática",
    excerpt: "Países de todo el mundo expresan su respaldo al pueblo venezolano en su camino hacia la libertad.",
    content: `La comunidad internacional ha respondido con entusiasmo y compromiso al proceso de transición democrática en Venezuela, ofreciendo apoyo político, económico y humanitario.

**Reconocimientos:**

Más de 50 países han reconocido oficialmente el gobierno de transición, incluyendo Estados Unidos, la Unión Europea, Canadá, Reino Unido y la mayoría de naciones latinoamericanas.

**Compromisos de apoyo:**

- Fondos de cooperación para la reconstrucción
- Asistencia técnica para reformas institucionales
- Apoyo humanitario inmediato
- Facilitación del retorno de la diáspora

**Mensaje al mundo:**

"Venezuela demuestra que la lucha pacífica por la democracia puede triunfar", declaró el Secretario General de las Naciones Unidas. El caso venezolano se convierte en ejemplo de resistencia cívica para el mundo.`,
    date: "22 Enero 2026",
    category: "Libertad",
    imageUrl: venezuelaImages[1],
  },
  "sanciones-levantadas": {
    title: "Estados Unidos y la Unión Europea anuncian levantamiento gradual de sanciones",
    excerpt: "Con el cambio democrático, las potencias occidentales inician el proceso de normalización de relaciones.",
    content: `El levantamiento de sanciones internacionales marca un nuevo capítulo en las relaciones de Venezuela con el mundo, abriendo oportunidades económicas para la recuperación nacional.

**Contexto para lectores internacionales:**

Las sanciones contra Venezuela fueron impuestas progresivamente desde 2015 por Estados Unidos, la Unión Europea, Canadá y otros países en respuesta a violaciones de derechos humanos, corrupción y erosión democrática. Incluyeron congelamiento de activos a funcionarios, prohibición de hacer negocios con el gobierno y la petrolera estatal PDVSA, y restricciones financieras. El debate sobre su impacto es complejo: el gobierno las culpó de la crisis económica, mientras que expertos señalan que los problemas estructurales precedieron las sanciones más severas.

**Proceso de levantamiento:**

Las sanciones serán levantadas de manera gradual, condicionadas al avance del proceso democrático:
- Fase 1: Levantamiento inmediato de sanciones humanitarias
- Fase 2: Acceso a mercados financieros internacionales
- Fase 3: Normalización completa de relaciones comerciales

**Impacto esperado:**

- Acceso a financiamiento internacional
- Reactivación del comercio exterior
- Atracción de inversiones
- Mejora en el acceso a medicinas y alimentos

El gobierno de transición ha agradecido el gesto y reiterado su compromiso con la democracia y los derechos humanos.`,
    date: "22 Enero 2026",
    category: "Economía",
    imageUrl: venezuelaImages[2],
  },
  "servicios-basicos-prioridad": {
    title: "Restauración de servicios básicos es prioridad del gobierno de transición",
    excerpt: "Electricidad, agua y transporte serán normalizados en los próximos meses.",
    content: `El gobierno de transición ha declarado como prioridad nacional la restauración de los servicios básicos que durante años fueron deficientes o inexistentes para millones de venezolanos.

**Contexto para lectores internacionales:**

A pesar de contar con el sistema hidroeléctrico del Guri (uno de los más grandes del mundo) y vastas reservas de gas y petróleo, Venezuela sufrió un colapso de servicios básicos sin precedentes. Apagones nacionales de varios días paralizaron el país en 2019. El agua llegaba de forma intermitente, obligando a familias a almacenar en tobos y tanques. El sistema de salud colapsó por falta de medicinas y equipos. El transporte público prácticamente desapareció. La falta de mantenimiento e inversión, combinada con corrupción y mala gestión, devastó la infraestructura del país.

**Plan de emergencia:**

**Electricidad:**
- Reparación de plantas generadoras
- Modernización de redes de distribución
- Eliminación de apagones programados

**Agua:**
- Rehabilitación de acueductos
- Plantas potabilizadoras operativas 24/7
- Fin del racionamiento

**Transporte:**
- Recuperación del metro de Caracas
- Renovación de flotas de autobuses
- Mejora de vialidad

Se espera que en un plazo de 6 meses los servicios básicos funcionen con normalidad en todo el territorio nacional.`,
    date: "21 Enero 2026",
    category: "Democracia",
    imageUrl: venezuelaImages[3],
  },
  "justicia-transicional": {
    title: "Se establece comisión de justicia transicional para investigar crímenes",
    excerpt: "Expertos nacionales e internacionales documentarán las violaciones a derechos humanos.",
    content: `Una comisión de justicia transicional ha sido establecida para investigar y documentar las violaciones a los derechos humanos cometidas durante los años de dictadura.

**Contexto para lectores internacionales:**

La Corte Penal Internacional abrió una investigación formal contra Venezuela por presuntos crímenes de lesa humanidad en 2021. Informes de la ONU documentaron ejecuciones extrajudiciales, torturas sistemáticas, desapariciones forzadas y represión violenta de protestas. Se estima que más de 500 personas murieron en protestas entre 2014 y 2019. Grupos como las FAES (Fuerzas de Acciones Especiales) fueron señalados como escuadrones de la muerte. La impunidad era casi total: menos del 1% de los casos de violaciones a derechos humanos resultaron en condenas.

**Objetivos de la comisión:**

- Documentar casos de tortura, desapariciones y ejecuciones
- Identificar a los responsables de crímenes de lesa humanidad
- Garantizar reparación a las víctimas
- Preservar la memoria histórica

**Composición:**

La comisión estará integrada por juristas venezolanos de reconocida trayectoria, representantes de organizaciones de derechos humanos y expertos internacionales designados por la ONU.

**Compromiso:**

"No habrá impunidad, pero tampoco venganza. Buscamos justicia y reconciliación nacional", declaró el presidente de la comisión.

Las víctimas y sus familias finalmente tendrán la verdad y la justicia que merecen.`,
    date: "21 Enero 2026",
    category: "Libertad",
    imageUrl: venezuelaImages[4],
  },
  "ayuda-humanitaria-llega": {
    title: "Primeros cargamentos de ayuda humanitaria internacional llegan al país",
    excerpt: "Medicinas, alimentos y suministros médicos comienzan a distribuirse en todo el territorio.",
    content: `Los primeros aviones y barcos con ayuda humanitaria internacional han llegado a Venezuela, trayendo alivio a millones de personas que sufrieron escasez durante años.

**Contexto para lectores internacionales:**

Durante años, el gobierno negó la existencia de una crisis humanitaria y bloqueó la entrada de ayuda internacional. En 2019, cargamentos de ayuda enviados por Estados Unidos y países vecinos fueron detenidos en las fronteras, generando enfrentamientos violentos. Mientras tanto, hospitales operaban sin medicinas básicas, enfermos de cáncer morían sin quimioterapia, y pacientes con VIH quedaban sin antirretrovirales. La desnutrición infantil alcanzó niveles críticos. Organizaciones humanitarias estimaron que 7 millones de venezolanos requerían asistencia urgente.

**Contenido de la ayuda:**

- Medicamentos esenciales y equipos médicos
- Alimentos no perecederos
- Suministros para hospitales
- Kits de higiene y agua potable

**Distribución:**

La ayuda será distribuida a través de organizaciones humanitarias reconocidas, garantizando que llegue a quienes más la necesitan sin intermediarios políticos.

**Países donantes:**

Estados Unidos, España, Colombia, Brasil, Canadá y decenas de países más han enviado ayuda. Organizaciones como la Cruz Roja y Médicos Sin Fronteras coordinan la logística.

"Por fin podemos ayudar al pueblo venezolano directamente", expresó un funcionario de ayuda humanitaria.`,
    date: "20 Enero 2026",
    category: "Economía",
    imageUrl: venezuelaImages[5],
  },
  "venezolanos-esperanza": {
    title: "El optimismo regresa: venezolanos expresan esperanza por el futuro",
    excerpt: "Encuestas muestran que la mayoría de la población confía en que el país mejorará.",
    content: `Por primera vez en años, las encuestas muestran que la mayoría de los venezolanos son optimistas sobre el futuro de su país. La esperanza ha regresado a Venezuela.

**Contexto para lectores internacionales:**

Venezuela fue durante décadas un país receptor de inmigrantes, conocido por su prosperidad petrolera, democracia estable y calidad de vida. Españoles, italianos, portugueses, colombianos y personas de todo el mundo construyeron sus vidas allí. La transformación de ese país próspero en uno de los más pobres de la región, con la mayor crisis migratoria del hemisferio occidental, representa una de las tragedias más dolorosas de América Latina contemporánea. Para los venezolanos, recuperar su país significa no solo mejorar materialmente, sino restaurar la dignidad y el orgullo de una nación que lo tuvo todo.

**Datos reveladores:**

- 78% de los venezolanos cree que el país mejorará en los próximos 12 meses
- 65% planea quedarse o regresar al país
- 82% confía en el proceso de transición democrática

**Voces del pueblo:**

"Mis hijos podrán crecer en un país libre", expresó una madre en Caracas. "Ahora sí vale la pena emprender", comentó un joven empresario en Valencia. "Voy a regresar a mi tierra", escribió un emigrante desde Perú.

**Retos por delante:**

Los venezolanos son conscientes de que la reconstrucción tomará tiempo, pero están dispuestos a trabajar juntos por el país que merecen.

La Venezuela que soñaron generaciones de venezolanos finalmente está al alcance.`,
    date: "20 Enero 2026",
    category: "Libertad",
    imageUrl: venezuelaImages[0],
  },
}

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function NoticiaPage({ params }: PageProps) {
  const { id } = await params
  const news = allNews[id]

  if (!news) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="font-serif text-3xl font-bold text-foreground mb-4">
              Noticia no encontrada
            </h1>
            <p className="text-muted-foreground mb-6">
              La noticia que buscas no existe o ha sido removida.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-primary hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver al inicio
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Editorial Notice */}
        <div className="bg-accent/20 border-b border-border">
          <div className="mx-auto max-w-3xl px-4 py-3">
            <p className="text-sm text-muted-foreground text-center">
              <span className="font-semibold">Nota editorial:</span> Este contenido refleja las aspiraciones del pueblo venezolano por la democracia y la libertad.
            </p>
          </div>
        </div>

        <article className="mx-auto max-w-3xl px-4 py-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>

          <div className="flex items-center gap-4 mb-4">
            <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium bg-accent text-accent-foreground rounded">
              <Tag className="h-3 w-3" />
              {news.category}
            </span>
            <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              {news.date}
            </span>
          </div>

          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance leading-tight">
            {news.title}
          </h1>

          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            {news.excerpt}
          </p>

          <div className="relative aspect-video rounded-lg overflow-hidden mb-8">
            <Image
              src={news.imageUrl || "/placeholder.svg"}
              alt={news.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="prose prose-lg max-w-none">
            {news.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                return (
                  <h2 key={index} className="font-serif text-xl font-bold text-foreground mt-8 mb-4">
                    {paragraph.replace(/\*\*/g, '')}
                  </h2>
                )
              }
              if (paragraph.startsWith('**')) {
                return (
                  <h3 key={index} className="font-serif text-lg font-semibold text-foreground mt-6 mb-3">
                    {paragraph.replace(/\*\*/g, '')}
                  </h3>
                )
              }
              if (paragraph.startsWith('-')) {
                const items = paragraph.split('\n')
                return (
                  <ul key={index} className="list-disc pl-6 space-y-2 text-foreground/90">
                    {items.map((item, i) => (
                      <li key={i}>{item.replace(/^- /, '')}</li>
                    ))}
                  </ul>
                )
              }
              return (
                <p key={index} className="text-foreground/90 leading-relaxed mb-4">
                  {paragraph}
                </p>
              )
            })}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}
