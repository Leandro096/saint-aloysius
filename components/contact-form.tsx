"use client";

import type React from "react";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Icon } from "@iconify/react";

const subjects = [
  { value: "general", label: "General Inquiry" },
  { value: "register", label: "Parish Registration" },
  { value: "sacrament", label: "Sacrament Information" },
  { value: "rcia", label: "RCIA Inquiry" },
  { value: "ministry", label: "Ministry Interest" },
  { value: "facility", label: "Facility Rental" },
  { value: "other", label: "Other" },
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");

  const getDefaultSubject = () => {
    if (typeParam === "register") return "register";
    if (typeParam === "rcia") return "rcia";
    if (typeParam === "prayer") return "general";
    return "general";
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: getDefaultSubject(),
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [responseMessage, setResponseMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, type: typeParam }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setResponseMessage(data.message);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "general",
          message: "",
        });
      } else {
        setStatus("error");
        setResponseMessage(
          data.error || "Something went wrong. Please try again.",
        );
      }
    } catch {
      setStatus("error");
      setResponseMessage("Failed to submit. Please try again later.");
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
            Message Sent
          </h3>
          <p className="mt-2 font-sans text-muted-foreground">
            {responseMessage}
          </p>
          <Button
            onClick={() => setStatus("idle")}
            variant="outline"
            className="mt-6"
          >
            Send Another Message
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-serif">
          <Icon icon="mdi:email" className="h-5 w-5 text-accent" />
          Contact Us
        </CardTitle>
        <CardDescription>
          Have a question or need more information? We&apos;d love to hear from
          you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="contact-name">Your Name *</Label>
              <Input
                id="contact-name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-email">Email *</Label>
              <Input
                id="contact-email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="contact-phone">Phone (optional)</Label>
              <Input
                id="contact-phone"
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-subject">Subject *</Label>
              <Select
                value={formData.subject}
                onValueChange={(value) =>
                  setFormData({ ...formData, subject: value })
                }
              >
                <SelectTrigger id="contact-subject">
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem key={subject.value} value={subject.value}>
                      {subject.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-message">Message *</Label>
            <Textarea
              id="contact-message"
              rows={5}
              placeholder="How can we help you?"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              required
            />
          </div>

          {status === "error" && (
            <p className="text-sm text-destructive">{responseMessage}</p>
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
                Sending...
              </>
            ) : (
              "Send Message"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
