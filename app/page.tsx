"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { siteContent } from "@/lib/siteContent";
import { 
  Search, 
  Handshake, 
  List, 
  HeadphonesIcon, 
  Shield, 
  Map,
  CheckCircle2,
  Mail,
  MapPin,
  ArrowRight,
  Star
} from "lucide-react";
import { useState } from "react";

const iconMap = {
  search: Search,
  handshake: Handshake,
  list: List,
  support: HeadphonesIcon,
  shield: Shield,
  map: Map,
};

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("Room Finding Inquiry - SGIndians");
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${siteContent.contact.email}?subject=${subject}&body=${body}`;
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-[#1e3a8a]">{siteContent.businessName}</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-sm font-medium hover:text-[#1e3a8a] transition-colors">
                {siteContent.footer.links.services}
              </a>
              <a href="#about" className="text-sm font-medium hover:text-[#1e3a8a] transition-colors">
                {siteContent.footer.links.about}
              </a>
              <a href="#process" className="text-sm font-medium hover:text-[#1e3a8a] transition-colors">
                {siteContent.footer.links.process}
              </a>
              <a href="#testimonials" className="text-sm font-medium hover:text-[#1e3a8a] transition-colors">
                {siteContent.footer.links.testimonials}
              </a>
              <a href="#contact" className="text-sm font-medium hover:text-[#1e3a8a] transition-colors">
                {siteContent.footer.links.contact}
              </a>
            </div>
            <Button onClick={scrollToContact} className="bg-[#1e3a8a] hover:bg-[#1e40af]">
              Book Consultation
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="bg-white/20 text-white border-none hover:bg-white/30">
                  {siteContent.tagline}
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                  {siteContent.hero.title}
                </h1>
                <p className="text-xl text-blue-100">
                  {siteContent.hero.subtitle}
                </p>
                <p className="text-lg text-blue-50 leading-relaxed">
                  {siteContent.hero.description}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  onClick={scrollToContact}
                  className="bg-white text-[#1e3a8a] hover:bg-gray-100 text-lg px-8"
                >
                  {siteContent.hero.ctaButton}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  onClick={scrollToServices}
                  className="border-white text-white hover:bg-white/10 text-lg px-8"
                >
                  {siteContent.hero.secondaryButton}
                </Button>
              </div>
            </div>
            <div className="relative h-[400px] lg:h-[600px] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src={siteContent.hero.image}
                alt={siteContent.hero.imageAlt}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1e3a8a] mb-4">
              {siteContent.services.title}
            </h2>
            <p className="text-xl text-gray-600">
              {siteContent.services.subtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteContent.services.list.map((service, index) => {
              const IconComponent = iconMap[service.icon as keyof typeof iconMap];
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow border-t-4 border-t-[#1e3a8a]">
                  <CardHeader>
                    <div className="w-12 h-12 bg-[#1e3a8a] rounded-lg flex items-center justify-center mb-4">
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1e3a8a] mb-4">
                  {siteContent.about.title}
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  {siteContent.about.subtitle}
                </p>
                <p className="text-base text-gray-700 leading-relaxed">
                  {siteContent.about.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {siteContent.about.stats.map((stat, index) => (
                  <div key={index} className="text-center p-6 bg-blue-50 rounded-lg">
                    <div className="text-3xl font-bold text-[#1e3a8a] mb-2">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                {siteContent.about.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-[#1e3a8a] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-[500px] lg:h-[700px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src={siteContent.about.image}
                alt={siteContent.about.imageAlt}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1e3a8a] mb-4">
              {siteContent.process.title}
            </h2>
            <p className="text-xl text-gray-600">
              {siteContent.process.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {siteContent.process.steps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="text-6xl font-bold text-[#1e3a8a]/10 mb-2">
                      {step.number}
                    </div>
                    <CardTitle className="text-xl mb-2">{step.title}</CardTitle>
                    <Badge variant="secondary" className="w-fit">{step.duration}</Badge>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
                {index < siteContent.process.steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="h-8 w-8 text-[#1e3a8a]/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1e3a8a] mb-4">
              {siteContent.testimonials.title}
            </h2>
            <p className="text-xl text-gray-600">
              {siteContent.testimonials.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {siteContent.testimonials.list.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardDescription className="text-base text-gray-700 leading-relaxed italic">
                    &ldquo;{testimonial.quote}&rdquo;
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    <p className="font-semibold text-[#1e3a8a]">{testimonial.author}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              {siteContent.cta.title}
            </h2>
            <p className="text-xl text-blue-100">
              {siteContent.cta.subtitle}
            </p>
            <p className="text-lg text-blue-50">
              {siteContent.cta.description}
            </p>
            <div className="pt-4">
              <Button 
                size="lg" 
                onClick={scrollToContact}
                className="bg-white text-[#1e3a8a] hover:bg-gray-100 text-lg px-12"
              >
                {siteContent.cta.buttonText}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <p className="text-sm text-blue-100 mt-4">
                {siteContent.cta.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1e3a8a] mb-4">
                {siteContent.contact.title}
              </h2>
              <p className="text-xl text-gray-600">
                {siteContent.contact.subtitle}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-[#1e3a8a] mt-1" />
                      <div>
                        <p className="font-medium text-gray-900">Email</p>
                        <a 
                          href={`mailto:${siteContent.contact.email}`}
                          className="text-[#1e3a8a] hover:underline"
                        >
                          {siteContent.contact.email}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-[#1e3a8a] mt-1" />
                      <div>
                        <p className="font-medium text-gray-900">Location</p>
                        <p className="text-gray-600">{siteContent.contact.location}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Map className="h-5 w-5 text-[#1e3a8a] mt-1" />
                      <div>
                        <p className="font-medium text-gray-900">Service Area</p>
                        <p className="text-gray-600">{siteContent.contact.serviceArea}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-[#1e3a8a] mb-2">Office Hours</h3>
                  <p className="text-gray-700">Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p className="text-gray-700">Saturday: 10:00 AM - 4:00 PM</p>
                  <p className="text-gray-700">Sunday: By appointment</p>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Send Us a Message</CardTitle>
                  <CardDescription>
                    Fill out the form below and we&apos;ll get back to you shortly
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Input
                        type="text"
                        placeholder={siteContent.contact.form.namePlaceholder}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Input
                        type="email"
                        placeholder={siteContent.contact.form.emailPlaceholder}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Input
                        type="tel"
                        placeholder={siteContent.contact.form.phonePlaceholder}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <Textarea
                        placeholder={siteContent.contact.form.messagePlaceholder}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        rows={6}
                      />
                    </div>
                    <Button type="submit" className="w-full bg-[#1e3a8a] hover:bg-[#1e40af]">
                      {siteContent.contact.form.submitButton}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1e3a8a] text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">{siteContent.businessName}</h3>
              <p className="text-blue-100 mb-4">{siteContent.footer.tagline}</p>
              <p className="text-blue-100">{siteContent.footer.location}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#services" className="text-blue-100 hover:text-white transition-colors">
                    {siteContent.footer.links.services}
                  </a>
                </li>
                <li>
                  <a href="#about" className="text-blue-100 hover:text-white transition-colors">
                    {siteContent.footer.links.about}
                  </a>
                </li>
                <li>
                  <a href="#process" className="text-blue-100 hover:text-white transition-colors">
                    {siteContent.footer.links.process}
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="text-blue-100 hover:text-white transition-colors">
                    {siteContent.footer.links.testimonials}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-blue-100 hover:text-white transition-colors">
                    {siteContent.footer.links.contact}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-blue-100 mb-2">
                <a href={`mailto:${siteContent.footer.email}`} className="hover:text-white transition-colors">
                  {siteContent.footer.email}
                </a>
              </p>
            </div>
          </div>
          <div className="border-t border-blue-700 pt-8 text-center text-blue-100">
            <p>{siteContent.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
