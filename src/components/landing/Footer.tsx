import { Instagram, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 px-6 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 
              className="text-2xl font-light mb-2" 
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Yanara Paneque
            </h3>
            <p className="text-background/60 text-sm">
              Maquillista Profesional & Hairstylist
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 text-sm text-background/70">
            <a href="#sobre-mi" className="hover:text-background transition-colors">Sobre Mí</a>
            <a href="#servicios" className="hover:text-background transition-colors">Servicios</a>
            <a href="#galeria" className="hover:text-background transition-colors">Galería</a>
            <a href="#testimonios" className="hover:text-background transition-colors">Testimonios</a>
            <a href="#contacto" className="hover:text-background transition-colors">Contacto</a>
          </nav>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
          >
            <Instagram className="w-5 h-5" />
          </a>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10 text-center">
          <p className="text-sm text-background/50 flex items-center justify-center gap-1">
            Hecho con <Heart className="w-4 h-4 text-primary fill-primary" /> por Yanara Paneque © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
