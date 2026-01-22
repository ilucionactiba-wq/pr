import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface NewsListItemProps {
  title: string
  date: string
  source?: string
  href?: string
}

export function NewsListItem({
  title,
  date,
  source = "Venezuela Hoy",
  href = "#",
}: NewsListItemProps) {
  return (
    <Link href={href} className="group block">
      <article className="py-5 border-b border-border flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">
              {date}
            </span>
          </div>
          <h3 className="font-serif text-lg md:text-xl font-medium text-foreground group-hover:text-primary transition-colors text-balance leading-snug">
            {title}
          </h3>
          <span className="text-xs text-muted-foreground mt-1 block">
            {source}
          </span>
        </div>
        <ArrowRight className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-1 transition-transform group-hover:translate-x-1 group-hover:text-primary" />
      </article>
    </Link>
  )
}
