import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "María González",
    role: "Novia",
    text: "Yanara hizo que mi día de boda fuera perfecto. Mi maquillaje duró toda la noche y nunca me había sentido tan hermosa. ¡Altamente recomendada!",
  },
  {
    name: "Carolina Ruiz",
    role: "Modelo",
    text: "Trabajar con Yanara es un placer. Entiende exactamente lo que necesitas y siempre supera las expectativas. Una verdadera artista.",
  },
  {
    name: "Ana Martínez",
    role: "Clienta Frecuente",
    text: "Llevo años confiando en Yanara para mis eventos importantes. Su talento y profesionalismo son incomparables. Cada visita es una experiencia maravillosa.",
  },
  {
    name: "Laura Sánchez",
    role: "Quinceañera",
    text: "Yanara hizo realidad el maquillaje de mis sueños para mis quince. Todas mis amigas querían saber quién me había maquillado. ¡Gracias por hacerme sentir una princesa!",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonios" className="py-24 md:py-32 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-primary mb-4 block font-medium">
            Testimonios
          </span>
          <h2 className="text-4xl md:text-5xl font-light">
            Lo que dicen <span className="italic">mis clientas</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card rounded-2xl p-8 shadow-sm border border-border/50 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/20" />
              <p className="text-muted-foreground leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-accent" />
                <div>
                  <h4 className="font-medium text-foreground">{testimonial.name}</h4>
                  <span className="text-sm text-muted-foreground">{testimonial.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
