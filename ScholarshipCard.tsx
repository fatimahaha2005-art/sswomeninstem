import { Heart, ExternalLink, Calendar, GraduationCap, Building2 } from "lucide-react";
import { Scholarship } from "@/data/scholarships";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Props {
  scholarship: Scholarship;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

function daysUntil(dateStr: string) {
  const diff = new Date(dateStr).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function ScholarshipCard({ scholarship, isFavorite, onToggleFavorite }: Props) {
  const days = daysUntil(scholarship.deadline);
  const isUrgent = days <= 30 && days > 0;
  const isPast = days <= 0;

  return (
    <div className="group relative rounded-xl border bg-card p-5 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
      {/* Type badge & favorite */}
      <div className="flex items-start justify-between mb-3">
        <Badge
          className={
            scholarship.type === "government"
              ? "bg-govt text-govt-foreground hover:bg-govt/90"
              : "bg-private text-private-foreground hover:bg-private/90"
          }
        >
          {scholarship.type === "government" ? "Government" : "Private"}
        </Badge>
        <button
          onClick={() => onToggleFavorite(scholarship.id)}
          className="p-1 rounded-full transition-colors hover:bg-muted"
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart
            className={`h-5 w-5 transition-colors ${
              isFavorite ? "fill-accent text-accent" : "text-muted-foreground"
            }`}
          />
        </button>
      </div>

      {/* Title */}
      <h3 className="font-display text-lg font-bold leading-tight mb-1 text-card-foreground">
        {scholarship.name}
      </h3>
      <p className="text-sm text-muted-foreground flex items-center gap-1 mb-3">
        <Building2 className="h-3.5 w-3.5" />
        {scholarship.provider}
      </p>

      {/* Description */}
      <p className="text-sm text-card-foreground/80 mb-4 line-clamp-3">{scholarship.description}</p>

      {/* Meta chips */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground">
          <GraduationCap className="h-3 w-3" />
          {scholarship.level}
        </span>
        <span className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground">
          {scholarship.field}
        </span>
        <span className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary font-semibold">
          {scholarship.amount}
        </span>
      </div>

      {/* Deadline */}
      <div className="flex items-center gap-1.5 text-xs mb-4">
        <Calendar className="h-3.5 w-3.5" />
        {isPast ? (
          <span className="text-destructive font-medium">Deadline passed</span>
        ) : isUrgent ? (
          <span className="text-accent font-medium">
            {days} days left — Apply soon!
          </span>
        ) : (
          <span className="text-muted-foreground">
            Deadline: {new Date(scholarship.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
          </span>
        )}
      </div>

      {/* CTA */}
      <a href={scholarship.url} target="_blank" rel="noopener noreferrer" className="block">
        <Button className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
          Apply Now <ExternalLink className="h-4 w-4" />
        </Button>
      </a>
    </div>
  );
}
