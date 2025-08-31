import { Heart } from "lucide-react";

const BlogFooter = () => {
  return (
    <footer className="bg-secondary/30 border-t border-border py-12">
      <div className="container mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-display text-xl font-semibold text-foreground">
              Mindful Words
            </h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              Un espacio dedicado a la reflexión consciente, donde cada palabra cuenta y cada pensamiento tiene su lugar.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-body font-medium text-foreground text-sm uppercase tracking-wide">
              Explorar
            </h4>
            <nav className="space-y-2">
              <a href="#" className="block font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
                Últimos Artículos
              </a>
              <a href="#" className="block font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
                Categorías
              </a>
              <a href="#" className="block font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
                Archivo
              </a>
              <a href="#" className="block font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
                Sobre Mí
              </a>
            </nav>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-body font-medium text-foreground text-sm uppercase tracking-wide">
              Mantente Conectado
            </h4>
            <p className="font-body text-sm text-muted-foreground">
              Recibe reflexiones semanales directamente en tu email.
            </p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="tu@email.com"
                className="flex-1 px-3 py-2 text-sm bg-background border border-border rounded-l-md focus:outline-none focus:ring-1 focus:ring-primary font-body"
              />
              <button className="px-4 py-2 bg-primary text-primary-foreground text-sm font-body rounded-r-md hover:bg-primary/90 transition-colors">
                Suscribirme
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="font-body text-xs text-muted-foreground">
              © 2024 Mindful Words. Creado con 
              <Heart className="inline h-3 w-3 mx-1 text-red-500 fill-current" />
              y mucha reflexión.
            </p>
            
            <div className="flex items-center space-x-6">
              <a href="#" className="font-body text-xs text-muted-foreground hover:text-foreground transition-colors">
                Privacidad
              </a>
              <a href="#" className="font-body text-xs text-muted-foreground hover:text-foreground transition-colors">
                Términos
              </a>
              <a href="#" className="font-body text-xs text-muted-foreground hover:text-foreground transition-colors">
                RSS
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default BlogFooter;