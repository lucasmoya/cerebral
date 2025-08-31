import BlogPostCard from "./BlogPostCard";

const samplePosts = [
  {
    id: 1,
    title: "La Belleza de la Simplicidad en el Diseño Digital",
    excerpt: "Exploramos cómo el minimalismo puede transformar no solo nuestros espacios digitales, sino también nuestra forma de pensar y crear. Menos ruido, más claridad.",
    category: "Diseño",
    readTime: "5 min",
    date: "15 Mar 2024"
  },
  {
    id: 2,
    title: "Reflexiones sobre la Creatividad Consciente",
    excerpt: "¿Qué significa crear con intención? En este artículo profundizamos en el proceso creativo mindful y cómo puede cambiar nuestro enfoque hacia el arte y la vida.",
    category: "Creatividad",
    readTime: "8 min",
    date: "12 Mar 2024"
  },
  {
    id: 3,
    title: "El Arte de la Escritura Contemplativa",
    excerpt: "La escritura como práctica meditativa. Descubre técnicas para conectar con tu voz interior y crear textos que resuenen con autenticidad y profundidad.",
    category: "Escritura",
    readTime: "6 min",
    date: "8 Mar 2024"
  },
  {
    id: 4,
    title: "Minimalismo Digital: Menos Apps, Más Presencia",
    excerpt: "Una guía práctica para simplificar nuestro ecosistema digital y recuperar el control sobre nuestra atención en un mundo lleno de distracciones constantes.",
    category: "Tecnología",
    readTime: "7 min",
    date: "5 Mar 2024"
  },
  {
    id: 5,
    title: "Espacios de Calma: Diseñando Ambientes Mindful",
    excerpt: "Cómo crear espacios físicos y digitales que fomenten la tranquilidad, la concentración y el bienestar. Pequeños cambios, grandes transformaciones.",
    category: "Diseño",
    readTime: "4 min",
    date: "1 Mar 2024"
  },
  {
    id: 6,
    title: "La Filosofía del Slow Living en la Era Digital",
    excerpt: "Reflexionamos sobre cómo adoptar un ritmo más pausado y consciente en nuestras vidas hiperconectadas, priorizando la calidad sobre la cantidad.",
    category: "Filosofía",
    readTime: "9 min",
    date: "28 Feb 2024"
  }
];

const BlogPosts = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-4">
            Últimos Artículos
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6" />
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            Ideas poco brillantes sobre historia, ciencia, innovación y todo lo que nos hace sentir inteligentes.
          </p>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {samplePosts.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors border-b border-transparent hover:border-muted-foreground pb-1">
            Ver más artículos
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogPosts;