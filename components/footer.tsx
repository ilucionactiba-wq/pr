import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-16">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-xl font-bold mb-2">Venezuela Hoy</h3>
            <p className="text-sm text-primary-foreground/80">
              Portal editorial que expresa las aspiraciones de libertad y democracia del pueblo venezolano.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider">
              Secciones
            </h4>
            <nav className="flex flex-col gap-2">
              <Link
                href="#libertad"
                className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Libertad
              </Link>
              <Link
                href="#democracia"
                className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Democracia
              </Link>
              <Link
                href="#destacadas"
                className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Destacadas
              </Link>
            </nav>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider">
              Contacto
            </h4>
            <p className="text-sm text-primary-foreground/80">
              contacto@venezuelahoy.com
            </p>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="font-serif text-lg italic text-primary-foreground mb-4">
            "Venezolanos trabajando por un mejor futuro"
          </p>
          <p className="text-xs text-primary-foreground/60">
            © {new Date().getFullYear()} Venezuela Hoy. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
