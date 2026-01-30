import { motion } from "framer-motion";
import { url } from "inspector";

const galleryItems = [
  { id: 1, span: "col-span-2 row-span-2", url:'/fotos/1.png' },
  { id: 2, span: "col-span-1 row-span-1",url:'/fotos/2.png' },
  { id: 3, span: "col-span-1 row-span-1" ,url:'/fotos/3.png'},
  { id: 4, span: "col-span-1 row-span-2",url:'/fotos/4.png' },
  { id: 5, span: "col-span-1 row-span-1",url:'/fotos/5.png' },
  { id: 6, span: "col-span-2 row-span-1",url:'/fotos/5.png' },
];

const Gallery = () => {
  return (
    <section id="galeria" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-primary mb-4 block font-medium">
            Portafolio
          </span>
          <h2 className="text-4xl md:text-5xl font-light">
            Mi <span className="italic">trabajo</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`${item.span} relative overflow-hidden rounded-2xl group cursor-pointer`}
            >
              {/* <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent to-secondary" /> */}
              <img
  src={item.url}
  alt="Trabajo de Yanara"
  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
/>
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-all duration-500" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-background text-sm tracking-widest uppercase font-medium">
                  Ver más
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
