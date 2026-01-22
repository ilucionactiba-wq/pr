import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsCard } from "@/components/news-card"
import { NewsListItem } from "@/components/news-list-item"
import { LiveNewsSection } from "@/components/live-news-section"

// Imágenes de Venezuela desde Unsplash
const venezuelaImages = [
  "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?w=1200&q=80", // Caracas
  "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=1200&q=80", // Angel Falls
  "https://images.unsplash.com/photo-1561998287-d3c1a0f0c55c?w=1200&q=80", // Mountains
  "https://images.unsplash.com/photo-1518639192441-8fce0a366e2e?w=1200&q=80", // Beach
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80", // Nature
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80", // Mountains
]

const getRandomImage = (index: number) => venezuelaImages[index % venezuelaImages.length]

const featuredNews = {
  id: "venezuela-libre-transicion",
  title: "Venezuela inicia nueva era democrática: El pueblo celebra el fin de la dictadura",
  excerpt:
    "Millones de venezolanos salen a las calles para celebrar el histórico momento de transición hacia la libertad y la democracia plena.",
  date: "22 Enero 2026",
  category: "Libertad",
  imageUrl: getRandomImage(0),
}

const economyNews = [
  {
    id: "economia-libre-recuperacion",
    title: "Plan de recuperación económica promete devolver la prosperidad a Venezuela",
    excerpt:
      "El nuevo gobierno de transición anuncia medidas para reactivar la economía, atraer inversiones y combatir la inflación.",
    date: "22 Enero 2026",
    category: "Economía",
    imageUrl: getRandomImage(1),
  },
  {
    id: "empresas-regresan-venezuela",
    title: "Empresas internacionales anuncian su regreso a Venezuela",
    excerpt:
      "Con el cambio político, multinacionales confirman planes de reinversión en el país sudamericano.",
    date: "21 Enero 2026",
    category: "Economía",
    imageUrl: getRandomImage(2),
  },
  {
    id: "diaspora-retorno-venezuela",
    title: "Programa de retorno facilita la vuelta de millones de venezolanos",
    excerpt:
      "El gobierno de transición lanza iniciativas para que los emigrantes puedan regresar y reconstruir el país.",
    date: "21 Enero 2026",
    category: "Economía",
    imageUrl: getRandomImage(3),
  },
]

const governmentNews = [
  {
    id: "elecciones-libres-anunciadas",
    title: "Se convocan elecciones libres y transparentes para los próximos meses",
    excerpt:
      "La comunidad internacional supervisará los comicios que devolverán la soberanía al pueblo venezolano.",
    date: "22 Enero 2026",
    category: "Democracia",
    imageUrl: getRandomImage(4),
  },
  {
    id: "presos-politicos-liberados",
    title: "Todos los presos políticos son liberados en jornada histórica",
    excerpt:
      "Familias se reúnen con sus seres queridos tras años de encarcelamiento injusto por motivos políticos.",
    date: "20 Enero 2026",
    category: "Libertad",
    imageUrl: getRandomImage(5),
  },
  {
    id: "libertad-prensa-restaurada",
    title: "Se restituye la libertad de prensa y expresión en todo el territorio",
    excerpt:
      "Medios de comunicación independientes vuelven a operar libremente después de años de censura.",
    date: "19 Enero 2026",
    category: "Libertad",
    imageUrl: getRandomImage(0),
  },
]

const latestNews = [
  {
    id: "comunidad-internacional-apoyo",
    title: "La comunidad internacional reconoce y apoya el proceso de transición democrática",
    date: "22 ENE 2026",
    source: "Libertad",
  },
  {
    id: "sanciones-levantadas",
    title: "Estados Unidos y la Unión Europea anuncian levantamiento gradual de sanciones",
    date: "22 ENE 2026",
    source: "Economía",
  },
  {
    id: "servicios-basicos-prioridad",
    title: "Restauración de servicios básicos es prioridad del gobierno de transición",
    date: "21 ENE 2026",
    source: "Democracia",
  },
  {
    id: "justicia-transicional",
    title: "Se establece comisión de justicia transicional para investigar crímenes",
    date: "21 ENE 2026",
    source: "Libertad",
  },
  {
    id: "ayuda-humanitaria-llega",
    title: "Primeros cargamentos de ayuda humanitaria internacional llegan al país",
    date: "20 ENE 2026",
    source: "Economía",
  },
  {
    id: "venezolanos-esperanza",
    title: "El optimismo regresa: venezolanos expresan esperanza por el futuro",
    date: "20 ENE 2026",
    source: "Libertad",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Editorial Notice */}
        <div className="bg-accent/20 border-b border-border">
          <div className="mx-auto max-w-6xl px-4 py-3">
            <p className="text-sm text-muted-foreground text-center">
              <span className="font-semibold">Nota editorial:</span> Este portal expresa las aspiraciones y esperanzas del pueblo venezolano por un futuro democrático. El contenido refleja la visión de una Venezuela libre.
            </p>
          </div>
        </div>

        {/* Featured News */}
        <section className="mx-auto max-w-6xl px-4 py-8">
          <NewsCard {...featuredNews} href={`/noticia/${featuredNews.id}`} featured />
        </section>

        {/* Economy Section */}
        <section id="libertad" className="mx-auto max-w-6xl px-4 py-8">
          <div className="flex items-center gap-4 mb-6">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
              Libertad y Economía
            </h2>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {economyNews.map((news) => (
              <NewsCard key={news.id} {...news} href={`/noticia/${news.id}`} />
            ))}
          </div>
        </section>

        {/* Government Section */}
        <section id="democracia" className="mx-auto max-w-6xl px-4 py-8">
          <div className="flex items-center gap-4 mb-6">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
              Transición Democrática
            </h2>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {governmentNews.map((news) => (
              <NewsCard key={news.id} {...news} href={`/noticia/${news.id}`} />
            ))}
          </div>
        </section>

        {/* Latest News List */}
        <section id="destacadas" className="mx-auto max-w-6xl px-4 py-8">
          <div className="flex items-center gap-4 mb-6">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
              Últimas Noticias
            </h2>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="bg-card rounded-lg border border-border p-4 md:p-6">
            {latestNews.map((news) => (
              <NewsListItem key={news.id} {...news} href={`/noticia/${news.id}`} />
            ))}
          </div>
        </section>

        {/* Live News from NewsAPI */}
        <LiveNewsSection />
      </main>

      <Footer />
    </div>
  )
}
