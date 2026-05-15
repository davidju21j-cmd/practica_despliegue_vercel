import Link from "next/link";
import { Instagram, Twitter, Facebook, Mail } from "lucide-react";

const footerLinks = {
  tienda: [
    { href: "/catalogo", label: "Catálogo" },
    { href: "/productos", label: "Todos los productos" },
    { href: "/carrito", label: "Carrito" },
  ],
  cuenta: [
    { href: "/login", label: "Iniciar sesión" },
    { href: "/registro", label: "Registrarse" },
    { href: "/contacto", label: "Contacto" },
  ],
  legal: [
    { href: "#", label: "Términos y condiciones" },
    { href: "#", label: "Política de privacidad" },
    { href: "#", label: "Devoluciones" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-neutral-100 bg-neutral-900 text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xl font-bold text-white">
              Moda<span className="text-brand-400">Urban</span>
            </p>
            <p className="mt-4 text-sm leading-relaxed">
              Tu tienda de moda moderna. Prendas y accesorios para jóvenes y adultos con estilo
              urbano.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" className="text-neutral-400 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="mailto:info@modaurban.com" className="text-neutral-400 hover:text-white transition-colors" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-white">Tienda</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.tienda.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white">Cuenta</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.cuenta.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white">Legal</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-neutral-800 pt-8 text-center text-sm text-neutral-500">
          © {new Date().getFullYear()} ModaUrban. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
