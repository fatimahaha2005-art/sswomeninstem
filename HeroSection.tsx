import heroImage from "@/assets/hero-women-stem.jpg";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-2xl mx-4 md:mx-8 mt-4">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Inspiring Indian women in STEM fields"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
      </div>
      <div className="relative z-10 px-6 md:px-12 py-16 md:py-24 max-w-2xl">
        <h1 className="font-display text-3xl md:text-5xl font-extrabold text-primary-foreground leading-tight mb-4">
          Empowering Women in STEM
        </h1>
        <p className="text-primary-foreground/90 text-base md:text-lg font-body leading-relaxed mb-6">
          Discover government and private scholarships designed to support female students 
          pursuing Science, Technology, Engineering & Mathematics across India.
        </p>
        <div className="flex gap-3 flex-wrap">
          <a href="#scholarships" className="inline-flex items-center px-6 py-3 rounded-lg bg-accent text-accent-foreground font-semibold transition-transform hover:scale-105">
            Browse Scholarships
          </a>
          <a href="#scholarships" className="inline-flex items-center px-6 py-3 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-semibold transition-colors hover:bg-primary-foreground/10">
            View Favorites
          </a>
        </div>
      </div>
    </section>
  );
}
