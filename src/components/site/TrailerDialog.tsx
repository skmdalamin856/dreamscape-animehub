import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  trailerId?: string | undefined;
};

export function TrailerDialog({ open, onOpenChange, title, trailerId }: Props) {
  const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${title} anime official trailer`)}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl border-border/60 bg-card/95 p-4 backdrop-blur-xl sm:p-6">
        <DialogHeader>
          <DialogTitle className="text-left text-lg">{title} — official trailer</DialogTitle>
        </DialogHeader>
        {trailerId ? (
          <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
            {open && (
              <iframe
                key={trailerId}
                src={`https://www.youtube-nocookie.com/embed/${trailerId}?autoplay=1&rel=0`}
                title={`${title} trailer`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            )}
          </div>
        ) : (
          <div className="flex flex-col items-start gap-4 rounded-xl border border-border/60 p-6">
            <p className="text-sm text-muted-foreground">
              We don't have an embedded trailer for this title yet. You can watch it on YouTube instead.
            </p>
            <Button asChild variant="secondary" className="rounded-full">
              <a href={searchUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="size-4" /> Find it on YouTube
              </a>
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}