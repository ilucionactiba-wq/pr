import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface NewsCardProps {
  title: string
  excerpt: string
  date: string
  category: string
  imageUrl: string
  href?: string
  featured?: boolean
}

export function NewsCard({
  title,
  excerpt,
  date,
  category,
  imageUrl,
  href = "#",
  featured = false,
}: NewsCardProps) {
  if (featured) {
    return (
      <Link href={href} className="group block">
        <article className="relative overflow-hidden rounded-lg bg-card border border-border">
          <div className="relative aspect-[16/9] md:aspect-[21/9]">
            <Image
              src={imageUrl || "/placeholder.svg"}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <span className="inline-block px-3 py-1 text-xs font-medium bg-accent text-accent-foreground rounded mb-3">
                {category}
              </span>
              <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 text-balance leading-tight">
                {title}
              </h2>
              <p className="text-white/80 text-sm md:text-base line-clamp-2 max-w-2xl">
                {excerpt}
              </p>
              <span className="text-white/60 text-xs mt-3 block">{date}</span>
            </div>
          </div>
        </article>
      </Link>
    )
  }

  return (
    <Link href={href} className="group block">
      <article className="bg-card rounded-lg border border-border overflow-hidden h-full flex flex-col">
        <div className="relative aspect-[16/10]">
          <Image
            src={imageUrl || "/placeholder.svg"}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="p-4 flex flex-col flex-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-accent">{category}</span>
            <span className="text-xs text-muted-foreground">{date}</span>
          </div>
          <h3 className="font-serif text-lg font-semibold text-foreground mb-2 line-clamp-2 text-balance group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 flex-1">
            {excerpt}
          </p>
          <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary">
            Leer más
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </article>
    </Link>
  )
}
