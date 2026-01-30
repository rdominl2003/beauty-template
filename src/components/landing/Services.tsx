import { motion } from "framer-motion";
import { Sparkles, Scissors, Crown, Palette } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Maquillaje Profesional",
    description: "Looks personalizados para eventos especiales, sesiones fotográficas, novias y maquillaje editorial."
  },
  {
    icon: Crown,
    title: "Peinados de Evento",
    description: "Recogidos elegantes, ondas glamurosas y estilos únicos para tu ocasión especial."
  },
  {
    icon: Scissors,
    title: "Hair Styling",
    description: "Cortes modernos, coloración artística y tratamientos que transforman tu cabello."
  },
  {
    icon: Sparkles,
    title: "Asesoría de Imagen",
    description: "Consultoría personalizada para encontrar tu estilo ideal y potenciar tu imagen."
  }
];

const Services = () => {
  return (
    <section id="servicios" className="py-24 md:py-32 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-primary mb-4 block font-medium">
            Servicios
          </span>
          <h2 className="text-4xl md:text-5xl font-light">
            Lo que puedo hacer <span className="italic">por ti</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-card rounded-2xl p-8 h-full shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-border/50">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-medium mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
