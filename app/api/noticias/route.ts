import { NextResponse } from "next/server"

const NEWS_API_KEY = process.env.NEWS_API_KEY

interface NewsAPIArticle {
  title: string
  description: string
  url: string
  urlToImage: string | null
  publishedAt: string
  source: { name: string }
}

interface NewsAPIResponse {
  status: string
  totalResults: number
  articles: NewsAPIArticle[]
}

export async function GET() {
  if (!NEWS_API_KEY) {
    return NextResponse.json(
      { error: "NEWS_API_KEY no configurada" },
      { status: 500 }
    )
  }

  try {
    // Buscar noticias sobre Venezuela - economía, política, gobierno
    const queries = [
      "Venezuela democracia",
      "Venezuela economía",
      "Venezuela gobierno",
      "Venezuela libertad",
    ]

    const randomQuery = queries[Math.floor(Math.random() * queries.length)]

    const response = await fetch(
      `https://newsapi.org/v2/everything?q=${encodeURIComponent(randomQuery)}&language=es&sortBy=publishedAt&pageSize=20`,
      {
        headers: {
          "X-Api-Key": NEWS_API_KEY,
        },
        next: { revalidate: 86400 }, // Cache por 24 horas
      }
    )

    if (!response.ok) {
      throw new Error(`NewsAPI error: ${response.status}`)
    }

    const data: NewsAPIResponse = await response.json()

    // Filtrar y transformar las noticias
    const noticias = data.articles
      .filter((article) => article.title && article.description)
      .map((article) => ({
        id: Buffer.from(article.url).toString("base64").slice(0, 20),
        title: article.title,
        excerpt: article.description,
        date: new Date(article.publishedAt).toLocaleDateString("es-VE", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        source: article.source.name,
        imageUrl: article.urlToImage,
        originalUrl: article.url,
        category: categorizeNews(article.title + " " + article.description),
      }))

    return NextResponse.json({
      noticias,
      lastUpdated: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error fetching news:", error)
    return NextResponse.json(
      { error: "Error al obtener noticias" },
      { status: 500 }
    )
  }
}

function categorizeNews(text: string): string {
  const lowerText = text.toLowerCase()

  if (
    lowerText.includes("democracia") ||
    lowerText.includes("elección") ||
    lowerText.includes("voto") ||
    lowerText.includes("oposición")
  ) {
    return "Democracia"
  }

  if (
    lowerText.includes("libertad") ||
    lowerText.includes("preso") ||
    lowerText.includes("derechos") ||
    lowerText.includes("protesta")
  ) {
    return "Libertad"
  }

  if (
    lowerText.includes("economía") ||
    lowerText.includes("dólar") ||
    lowerText.includes("inflación") ||
    lowerText.includes("petróleo")
  ) {
    return "Economía"
  }

  return "Actualidad"
}
