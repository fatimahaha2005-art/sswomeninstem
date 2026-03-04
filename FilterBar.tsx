import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";

export type Filters = {
  search: string;
  type: "all" | "government" | "private";
  field: string;
  level: string;
  showFavorites: boolean;
};

interface Props {
  filters: Filters;
  onChange: (f: Filters) => void;
}

const fields = ["All Fields", "Science", "Technology", "Engineering", "Mathematics", "All STEM"];
const levels = ["All Levels", "Undergraduate", "Postgraduate", "PhD"];

export function FilterBar({ filters, onChange }: Props) {
  const chipClass = (active: boolean) =>
    `px-3 py-1.5 rounded-full text-sm font-medium cursor-pointer transition-colors ${
      active
        ? "bg-primary text-primary-foreground"
        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
    }`;

  return (
    <div id="scholarships" className="space-y-4 px-4 md:px-8 pt-8">
      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search scholarships..."
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          className="pl-10 bg-card"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />

        {/* Type filter */}
        {(["all", "government", "private"] as const).map((t) => (
          <button
            key={t}
            onClick={() => onChange({ ...filters, type: t })}
            className={chipClass(filters.type === t)}
          >
            {t === "all" ? "All Types" : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}

        <span className="w-px h-5 bg-border" />

        {/* Field filter */}
        <select
          value={filters.field}
          onChange={(e) => onChange({ ...filters, field: e.target.value })}
          className="px-3 py-1.5 rounded-full text-sm bg-secondary text-secondary-foreground border-0 cursor-pointer"
        >
          {fields.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>

        {/* Level filter */}
        <select
          value={filters.level}
          onChange={(e) => onChange({ ...filters, level: e.target.value })}
          className="px-3 py-1.5 rounded-full text-sm bg-secondary text-secondary-foreground border-0 cursor-pointer"
        >
          {levels.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>

        <span className="w-px h-5 bg-border" />

        {/* Favorites toggle */}
        <button
          onClick={() => onChange({ ...filters, showFavorites: !filters.showFavorites })}
          className={chipClass(filters.showFavorites)}
        >
          ♥ Favorites
        </button>
      </div>
    </div>
  );
}
