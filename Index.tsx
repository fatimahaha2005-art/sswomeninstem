import { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FilterBar, Filters } from "@/components/FilterBar";
import { ScholarshipCard } from "@/components/ScholarshipCard";
import { scholarships } from "@/data/scholarships";
import { useFavorites } from "@/hooks/useFavorites";
import { useTheme } from "@/hooks/useTheme";

const Index = () => {
  const { dark, toggle } = useTheme();
  const { toggleFavorite, isFavorite } = useFavorites();
  const [filters, setFilters] = useState<Filters>({
    search: "",
    type: "all",
    field: "All Fields",
    level: "All Levels",
    showFavorites: false,
  });

  const filtered = useMemo(() => {
    return scholarships.filter((s) => {
      if (filters.type !== "all" && s.type !== filters.type) return false;
      if (filters.field !== "All Fields" && s.field !== filters.field) return false;
      if (filters.level !== "All Levels" && s.level !== filters.level) return false;
      if (filters.showFavorites && !isFavorite(s.id)) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        return (
          s.name.toLowerCase().includes(q) ||
          s.provider.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [filters, isFavorite]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar dark={dark} onToggleTheme={toggle} />
      <HeroSection />
      <FilterBar filters={filters} onChange={setFilters} />

      <div className="px-4 md:px-8 py-8">
        <p className="text-sm text-muted-foreground mb-4">
          Showing {filtered.length} scholarship{filtered.length !== 1 ? "s" : ""}
        </p>
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">No scholarships match your filters.</p>
            <button
              onClick={() =>
                setFilters({ search: "", type: "all", field: "All Fields", level: "All Levels", showFavorites: false })
              }
              className="mt-4 text-primary underline font-medium"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((s) => (
              <ScholarshipCard
                key={s.id}
                scholarship={s}
                isFavorite={isFavorite(s.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t py-8 px-4 md:px-8 text-center text-sm text-muted-foreground">
        <p className="font-display text-base font-semibold text-foreground mb-1">SheSTEM India</p>
        <p>Empowering the next generation of women in Science, Technology, Engineering & Mathematics.</p>
      </footer>
    </div>
  );
};

export default Index;
