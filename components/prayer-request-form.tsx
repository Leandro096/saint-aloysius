"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Icon } from "@iconify/react";

export function PrayerRequestForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    intention: "",
    isPrivate: false,
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/prayer-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setMessage(data.message);
        setFormData({ name: "", email: "", intention: "", isPrivate: false });
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Failed to submit. Please try again later.");
    }
  };

  if (status === "success") {
    return (
      <Card className="border-accent">
        <CardContent className="p-8 text-center">
          <Icon
            icon="mdi:check-circle"
            className="mx-auto h-12 w-12 text-accent"
          />
          <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
            Prayer Request Received
          </h3>
          <p className="mt-2 font-sans text-muted-foreground">{message}</p>
          <Button
            onClick={() => setStatus("idle")}
            variant="outline"
            className="mt-6"
          >
            Submit Another Request
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-serif">
          <Icon icon="mdi:heart" className="h-5 w-5 text-accent" />
          Prayer Request
        </CardTitle>
        <CardDescription>
          Share your prayer intentions with our community. We pray together for
          all who are in need.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="prayer-name">Your Name *</Label>
              <Input
                id="prayer-name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="prayer-email">Email (optional)</Label>
              <Input
                id="prayer-email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="intention">Prayer Intention *</Label>
            <Textarea
              id="intention"
              rows={4}
              placeholder="Please share your prayer intention..."
              value={formData.intention}
              onChange={(e) =>
                setFormData({ ...formData, intention: e.target.value })
              }
              required
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="private"
              checked={formData.isPrivate}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, isPrivate: checked as boolean })
              }
            />
            <Label htmlFor="private" className="text-sm text-muted-foreground">
              Keep my intention private (only shared with priests)
            </Label>
          </div>

          {status === "error" && (
            <p className="text-sm text-destructive">{message}</p>
          )}

          <Button
            type="submit"
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
            disabled={status === "loading"}
          >
            {status === "loading" ? (
              <>
                <Icon
                  icon="mdi:loading"
                  className="mr-2 h-4 w-4 animate-spin"
                />
                Submitting...
              </>
            ) : (
              "Submit Prayer Request"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
