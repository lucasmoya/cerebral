import heroImage from "@/assets/blog-hero.jpg";

const BlogHero = () => {
  return (
    <section className="relative bg-blog-hero min-h-[60vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Blog Hero Background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-accent/30" />
        {/* Smooth fade transition at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
        <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold text-foreground mb-6 leading-tight">
          El lado oscuro de las ideas brillantes
        </h2>
        
        <p className="font-body text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          Un rincón de investigaciones poco serias y pensamientos que insisten en parecer importantes.
        </p>

        <div className="flex items-center justify-center space-x-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-border" />
          <span className="font-body text-sm text-muted-foreground tracking-wider uppercase">
            Exploremos Juntos
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-border" />
        </div>
      </div>
    </section>
  );
};

export default BlogHero;