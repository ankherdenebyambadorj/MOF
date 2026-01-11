"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="border-b border-border bg-secondary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-6xl text-balance">Get in Touch</h1>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">
              Have questions? We're here to help with your inquiries
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2">
              {/* Contact Form */}
              <div>
                <h2 className="mb-6 font-serif text-3xl font-bold text-foreground">Send Us a Message</h2>
                <Card className="border-border bg-card">
                  <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-foreground">
                          Name
                        </Label>
                        <Input
                          id="name"
                          placeholder="Your name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          className="bg-background"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-foreground">
                          Email
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your.email@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          className="bg-background"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="subject" className="text-foreground">
                          Subject
                        </Label>
                        <Input
                          id="subject"
                          placeholder="What is this about?"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          required
                          className="bg-background"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-foreground">
                          Message
                        </Label>
                        <Textarea
                          id="message"
                          placeholder="Your message..."
                          rows={6}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          required
                          className="bg-background resize-none"
                        />
                      </div>

                      <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground">
                        Send Message
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 className="mb-6 font-serif text-3xl font-bold text-foreground">Contact Information</h2>
                  <div className="space-y-6">
                    <Card className="border-border bg-card">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                            <MapPin className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="mb-1 font-serif text-lg font-semibold text-foreground">Address</h3>
                            <p className="text-sm text-muted-foreground">
                              MOF Headquarters
                              <br />
                              Ulaanbaatar, Mongolia
                              <br />
                              14200
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-border bg-card">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                            <Phone className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="mb-1 font-serif text-lg font-semibold text-foreground">Phone</h3>
                            <p className="text-sm text-muted-foreground">+976 1234 5678</p>
                            <p className="text-sm text-muted-foreground">+976 9876 5432</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-border bg-card">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                            <Mail className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="mb-1 font-serif text-lg font-semibold text-foreground">Email</h3>
                            <p className="text-sm text-muted-foreground">info@mof.mn</p>
                            <p className="text-sm text-muted-foreground">competition@mof.mn</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-border bg-card">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                            <Clock className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="mb-1 font-serif text-lg font-semibold text-foreground">Office Hours</h3>
                            <p className="text-sm text-muted-foreground">Monday - Friday: 9:00 AM - 6:00 PM</p>
                            <p className="text-sm text-muted-foreground">Saturday: 10:00 AM - 2:00 PM</p>
                            <p className="text-sm text-muted-foreground">Sunday: Closed</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="border-t border-border bg-secondary py-16">
          <div className="container mx-auto px-4">
            <div className="aspect-video w-full overflow-hidden rounded-lg border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d43329.47481777717!2d106.85358965000001!3d47.9188613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d9692e87d1f2dff%3A0xae0ec289ffc1d5ff!2sUlaanbaatar%2C%20Mongolia!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="MOF Location"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
