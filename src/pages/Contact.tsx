import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: formData
      });

      if (error) throw error;

      toast.success('Thank you! We will get back to you soon.');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - City Cabs Chennai | Get in Touch</title>
        <meta name="description" content="Contact City Cabs Chennai for reliable taxi services. Call +91 8428297982, email booking@cabschennai.in. 24/7 booking available. Located near Chennai International Airport, Pazhavanthangal. Professional drivers, clean vehicles, competitive rates for airport transfers and outstation trips." />
        <meta name="keywords" content="Chennai taxi contact, City Cabs Chennai phone, Chennai airport taxi booking, taxi service Chennai contact number, cab booking Chennai" />
        <link rel="canonical" href="https://citycabs.in/contact" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "City Cabs Chennai",
            "image": "https://citycabs.in/logo.png",
            "telephone": "+91-8428297982",
            "email": "booking@cabschennai.in",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "12/20, 16th St, near Chennai International airport, Nehru Colony, Pazhavanthangal",
              "addressLocality": "Chennai",
              "addressRegion": "Tamil Nadu",
              "postalCode": "600061",
              "addressCountry": "IN"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "13.0827",
              "longitude": "80.2707"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday"
                ],
                "opens": "00:00",
                "closes": "23:59"
              }
            ],
            "priceRange": "₹₹",
            "url": "https://citycabs.in/contact",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "350"
            },
            "areaServed": {
              "@type": "City",
              "name": "Chennai"
            }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "mainEntity": {
              "@type": "Organization",
              "name": "City Cabs Chennai",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-8428297982",
                "contactType": "customer service",
                "email": "booking@cabschennai.in",
                "availableLanguage": ["English", "Tamil", "Hindi"],
                "areaServed": "IN"
              }
            }
          })}
        </script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16">
            <div className="container mx-auto px-4">
              <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">
                Contact City Cabs Chennai - Your Trusted Transportation Partner
              </h1>
              <p className="text-xl text-center text-muted-foreground max-w-3xl mx-auto mb-8">
                Welcome to City Cabs Chennai, your premier taxi service provider in Chennai and Tamil Nadu. We specialize in airport transfers, outstation trips, full-day and half-day rentals, and intercity travel. Our professional drivers ensure safe, comfortable, and punctual service 24/7. Located conveniently near Chennai International Airport in Pazhavanthangal, we offer competitive rates, well-maintained vehicles including sedans, SUVs, and maxi cabs, and instant booking through phone, email, or WhatsApp. Whether you need a quick airport pickup, a family trip to Pondicherry, or corporate transportation, City Cabs Chennai delivers reliable service with a smile. Our fleet includes Hyundai Aura sedans, Toyota Innova Crysta SUVs, and Tempo Traveller maxi cabs to accommodate all your travel needs. Contact us today for hassle-free booking and experience the difference of traveling with Chennai's most trusted cab service.
              </p>
            </div>
          </section>

          {/* Contact Information & Form */}
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              <div className="grid gap-8 lg:grid-cols-2">
                {/* Contact Information */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Contact Information</CardTitle>
                      <CardDescription>Get in touch with us through any of these channels</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <Phone className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Phone</h3>
                          <p className="text-muted-foreground">+91 8428297982</p>
                          <p className="text-sm text-muted-foreground">Available 24/7</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <Mail className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Email</h3>
                          <p className="text-muted-foreground">booking@cabschennai.in</p>
                          <p className="text-sm text-muted-foreground">We'll respond within 24 hours</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <MapPin className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Address</h3>
                          <p className="text-muted-foreground">
                            12/20, 16th St, near Chennai International airport,<br />
                            Nehru Colony, Pazhavanthangal,<br />
                            Chennai, Tamil Nadu 600061, India
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <Clock className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Business Hours</h3>
                          <p className="text-muted-foreground">
                            <strong>24/7 Service Available</strong> (Reservation)<br />
                            Office: Monday - Sunday<br />
                            09:00 hours - 21:00 hours
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <MessageCircle className="h-5 w-5" />
                        Quick Links - Instant Support
                      </CardTitle>
                      <CardDescription>Get immediate assistance through multiple channels</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <Button variant="default" size="lg" className="w-full justify-start" asChild>
                          <a href="https://wa.me/918428297982?text=Hello%20City%20Cabs!%20I%20need%20assistance." target="_blank" rel="noopener noreferrer">
                            <MessageCircle className="mr-2 h-5 w-5" />
                            Chat on WhatsApp
                          </a>
                        </Button>
                        <Button variant="outline" size="lg" className="w-full justify-start" asChild>
                          <a href="tel:+918428297982">
                            <Phone className="mr-2 h-5 w-5" />
                            Call Now - 24/7 Available
                          </a>
                        </Button>
                        <Button variant="outline" size="lg" className="w-full justify-start" asChild>
                          <a href="mailto:booking@cabschennai.in">
                            <Mail className="mr-2 h-5 w-5" />
                            Email Us
                          </a>
                        </Button>
                      </div>
                      <div className="mt-4 p-3 bg-primary/5 rounded-lg">
                        <p className="text-sm text-muted-foreground text-center">
                          <strong>Response Time:</strong> Typically within 5 minutes
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Contact Form */}
                <Card>
                  <CardHeader>
                    <CardTitle>Send us a Message</CardTitle>
                    <CardDescription>Fill out the form below and we'll get back to you soon</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          rows={5}
                          required
                        />
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Map Section */}
          <section className="py-16 bg-secondary/5">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-4">Find City Cabs Chennai on the Map</h2>
              <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
                Located conveniently near Chennai International Airport. Easy access from all major areas of Chennai.
              </p>
              <div className="w-full h-[500px] rounded-lg overflow-hidden shadow-lg border border-border">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.5366408356547!2d80.14184931482213!3d13.004444390842907!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267e4e8e0b0f9%3A0x1c8c8c8c8c8c8c8c!2s16th%20St%2C%20Nehru%20Colony%2C%20Pazhavanthangal%2C%20Chennai%2C%20Tamil%20Nadu%20600061!5e0!3m2!1sen!2sin!4v1637234567890!5m2!1sen!2sin"
                  width="100%" 
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="City Cabs Chennai Location - Near Chennai Airport"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </section>

          {/* Thank You Section */}
          <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-16 border-t border-border">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl font-bold mb-4">Thank You for Visiting City Cabs Chennai!</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6">
                We sincerely appreciate your interest in City Cabs Chennai, the leading taxi service provider in Chennai and Tamil Nadu. 
                Whether you're planning an airport transfer, outstation trip, wedding transportation, or daily commute, we're committed to 
                making your journey safe, comfortable, and memorable. Your trust drives us to maintain the highest standards of service, 
                cleanliness, and punctuality. Our professional drivers and well-maintained fleet are ready to serve you 24/7.
              </p>
              <p className="text-base text-muted-foreground max-w-2xl mx-auto mb-8">
                Thank you for choosing City Cabs Chennai - where every journey matters. We look forward to serving you!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button size="lg" asChild>
                  <a href="/#home">Book Your Ride Now</a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="/about">Learn More About Us</a>
                </Button>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
