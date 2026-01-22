"use client"

import { useEffect, useState } from "react"
import { ExternalLink, RefreshCw } from "lucide-react"

interface LiveNews {
  id: string
  title: string
  excerpt: string
  date: string
  source: string
  imageUrl: string | null
  originalUrl: string
  category: string
}

interface NewsResponse {
  noticias: LiveNews[]
  lastUpdated: string
}

export function LiveNewsSection() {
  const [news, setNews] = useState<LiveNews[]>([])
  const [lastUpdated, setLastUpdated] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchNews = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/noticias")
      if (!response.ok) throw new Error("Error al cargar noticias")

      const data: NewsResponse = await response.json()
      setNews(data.noticias)
      setLastUpdated(data.lastUpdated)
    } catch (err) {
      setError("No se pudieron cargar las noticias en vivo")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchNews()
  }, [])

  if (loading) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex items-center gap-4 mb-6">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
            Noticias en Vivo
          </h2>
          <div className="animate-spin">
            <RefreshCw className="h-5 w-5 text-muted-foreground" />
          </div>
        </div>
        <div className="grid gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse bg-muted h-24 rounded-lg" />
          ))}
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex items-center gap-4 mb-6">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
            Noticias en Vivo
          </h2>
        </div>
        <div className="bg-muted/50 rounded-lg p-6 text-center">
          <p className="text-muted-foreground">{error}</p>
          <button
            onClick={fetchNews}
            className="mt-4 text-sm text-primary hover:underline"
          >
            Intentar de nuevo
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
            Noticias en Vivo
          </h2>
          <span className="flex items-center gap-2 text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full">
            <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
            Actualización automática cada 24h
          </span>
        </div>
        {lastUpdated && (
          <p className="text-xs text-muted-foreground hidden md:block">
            Última actualización:{" "}
            {new Date(lastUpdated).toLocaleString("es-VE")}
          </p>
        )}
      </div>

      <div className="grid gap-4">
        {news.slice(0, 8).map((item) => (
          <a
            key={item.id}
            href={item.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
          >
            {item.imageUrl && (
              <div className="hidden sm:block w-24 h-24 flex-shrink-0">
                <img
                  src={item.imageUrl || "/placeholder.svg"}
                  alt=""
                  className="w-full h-full object-cover rounded"
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">
                  {item.category}
                </span>
                <span className="text-xs text-muted-foreground">
                  {item.source}
                </span>
              </div>
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                {item.excerpt}
              </p>
              <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                <span>{item.date}</span>
                <ExternalLink className="h-3 w-3" />
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-4 p-3 bg-accent/20 rounded-lg">
        <p className="text-xs text-muted-foreground text-center">
          Noticias obtenidas de fuentes internacionales verificadas. Haz clic en
          cualquier noticia para leer el artículo completo en su fuente
          original.
        </p>
      </div>
    </section>
  )
}
