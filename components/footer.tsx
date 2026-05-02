import Link from "next/link"
import { navigation, siteConfig } from "@/lib/data"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🌿</span>
              <span className="font-serif text-2xl font-bold tracking-wide">
                {siteConfig.name}
              </span>
            </Link>
            <p className="text-primary-foreground/80 max-w-md leading-relaxed">
              Cocinar también es recordar. {siteConfig.tagline}.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Explorar</h3>
            <ul className="space-y-3">
              {navigation.links.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3 text-primary-foreground/80">
              <li>{siteConfig.author}</li>
              <li>{siteConfig.location}</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/60">
          <p>© {siteConfig.year} {siteConfig.name} · {siteConfig.author} · {siteConfig.location}</p>
          <p className="mt-2">Talento Tech 2026 MINTIC</p>
        </div>
      </div>
    </footer>
  )
}
