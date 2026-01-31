import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { events } from "@/lib/mock-data";
import { Icon } from "@iconify/react";

export function UpcomingEvents() {
  // Sort events by date and get upcoming ones
  const upcomingEvents = events
    .filter((e) => new Date(e.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Spiritual: "bg-primary text-primary-foreground",
      Outreach: "bg-accent text-accent-foreground",
      Youth: "bg-chart-2 text-primary-foreground",
      Ministry: "bg-chart-3 text-primary-foreground",
      Sacramental: "bg-chart-1 text-primary-foreground",
    };
    return colors[category] || "bg-secondary text-secondary-foreground";
  };

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-serif text-xl">
          <Icon icon="mdi:calendar" className="h-5 w-5 text-accent" />
          Upcoming Events
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="rounded-lg border border-border p-4 transition-colors hover:bg-secondary/50"
            >
              <div className="mb-2 flex items-start justify-between gap-2">
                <h4 className="font-serif font-semibold text-foreground line-clamp-2">
                  {event.title}
                </h4>
                <Badge className={getCategoryColor(event.category)}>
                  {event.category}
                </Badge>
              </div>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <Icon icon="mdi:calendar" className="h-3.5 w-3.5" />
                  {new Date(event.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
                <p className="flex items-center gap-2">
                  <Icon icon="mdi:clock" className="h-3.5 w-3.5" />
                  {event.time}
                </p>
                <p className="flex items-center gap-2">
                  <Icon icon="mdi:map-pin" className="h-3.5 w-3.5" />
                  {event.location}
                </p>
              </div>
            </div>
          ))}
        </div>

        {upcomingEvents.length === 0 && (
          <p className="py-8 text-center text-muted-foreground">
            No upcoming events scheduled.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
