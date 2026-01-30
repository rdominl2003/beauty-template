import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="sobre-mi" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            {/* <div className="aspect-[3/4] bg-gradient-to-br from-secondary to-accent rounded-2xl shadow-2xl" /> */}
            {/* <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl" /> */}
            <img src="/public/yanara.png" alt="" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-sm tracking-[0.3em] uppercase text-primary mb-4 block font-medium">
              Sobre Mí
            </span>
            <h2 className="text-4xl md:text-5xl font-light mb-8 leading-tight">
              Arte, Pasión y <br />
              <span className="italic">Belleza Natural</span>
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Soy Yanara Paneque, una artista del maquillaje y el cabello con más de una década 
                de experiencia transformando la belleza natural de cada persona que confía en mis manos.
              </p>
              <p>
                Mi filosofía es simple: cada rostro cuenta una historia única, y mi trabajo es 
                resaltar esa belleza auténtica que ya existe en ti. No se trata de ocultar, 
                sino de <span className="text-foreground font-medium">realzar tu esencia</span>.
              </p>
              <p>
                Desde novias radiantes hasta sesiones editoriales, cada proyecto es una oportunidad 
                para crear magia y hacer que te sientas la mejor versión de ti misma.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
