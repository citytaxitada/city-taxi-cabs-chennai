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
        <link rel="canonical" href="https://cabschennai.in/contact" />
        <meta property="og:title" content="Contact Us - City Cabs Chennai | Get in Touch" />
        <meta property="og:description" content="Contact City Cabs Chennai for reliable taxi services. Call +91 8428297982, email booking@cabschennai.in. 24/7 booking available." />
        <meta property="og:url" content="https://cabschennai.in/contact" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Us - City Cabs Chennai" />
        <meta name="twitter:description" content="Contact City Cabs Chennai for reliable taxi services. Available 24/7." />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "ContactPage",
                "@id": "https://cabschennai.in/contact#contactpage",
                "url": "https://cabschennai.in/contact",
                "name": "Contact City Cabs Chennai",
                "description": "Get in touch with City Cabs Chennai for reliable taxi services",
                "isPartOf": { "@id": "https://cabschennai.in/contact#website" }
              },
              {
                "@type": "LocalBusiness",
                "@id": "https://cabschennai.in/contact#localbusiness",
                "name": "City Cabs Chennai",
                "image": { "@id": "https://cabschennai.in/contact#logo" },
                "telephone": "+918428297982",
                "email": "booking@cabschennai.in",
                "url": "https://cabschennai.in",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
                  "addressLocality": "Chennai",
                  "addressRegion": "Tamil Nadu",
                  "postalCode": "600101",
                  "addressCountry": "IN"
                },
                "geo": { "@id": "https://cabschennai.in/contact#geo" },
                "openingHoursSpecification": {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                  "opens": "00:00",
                  "closes": "23:59"
                },
                "priceRange": "₹₹",
                "aggregateRating": { "@id": "https://cabschennai.in/contact#rating" },
                "areaServed": { "@type": "City", "name": "Chennai" }
              },
              {
                "@type": "Organization",
                "@id": "https://cabschennai.in/contact#organization",
                "name": "City Cabs Chennai",
                "url": "https://cabschennai.in",
                "logo": { "@id": "https://cabschennai.in/contact#logo" },
                "contactPoint": {
                  "@type": "ContactPoint",
                  "telephone": "+918428297982",
                  "contactType": "customer service",
                  "email": "booking@cabschennai.in",
                  "availableLanguage": ["English", "Tamil", "Hindi"],
                  "areaServed": "IN"
                },
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
                  "addressLocality": "Chennai",
                  "addressRegion": "Tamil Nadu",
                  "postalCode": "600101",
                  "addressCountry": "IN"
                }
              },
              {
                "@type": "WebPage",
                "@id": "https://cabschennai.in/contact#webpage",
                "url": "https://cabschennai.in/contact",
                "name": "Contact City Cabs Chennai",
                "description": "Contact City Cabs Chennai for reliable taxi services",
                "isPartOf": { "@id": "https://cabschennai.in/contact#website" }
              },
              {
                "@type": "GeoCoordinates",
                "@id": "https://cabschennai.in/contact#geo",
                "latitude": "13.0827",
                "longitude": "80.2707"
              },
              {
                "@type": "FAQPage",
                "@id": "https://cabschennai.in/contact#faqpage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "What is the phone number to contact City Cabs Chennai?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "You can reach City Cabs Chennai at +91 8428297982. We are available 24/7 for bookings and customer support."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What is the email address for booking?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Email us at booking@cabschennai.in for reservations and inquiries. We typically respond within 24 hours."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Where is City Cabs Chennai located?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "We are located at #W 303, 20th St, C-Sector, Anna Nagar West Extension, Chennai, Tamil Nadu 600101, India. Conveniently near Chennai International Airport."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What are the office hours?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Our office is open Monday to Sunday from 09:00 to 21:00. However, our 24/7 booking service is always available for your convenience."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How can I get immediate assistance?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "For immediate assistance, call +91 8428297982 or send a WhatsApp message. Our response time is typically within 5 minutes."
                    }
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://cabschennai.in/contact#breadcrumb",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
                  { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://cabschennai.in/contact" }
                ]
              },
              {
                "@type": "WebSite",
                "@id": "https://cabschennai.in/contact#website",
                "url": "https://cabschennai.in",
                "name": "City Cabs Chennai",
                "publisher": { "@id": "https://cabschennai.in/contact#organization" }
              },
              {
                "@type": "ImageObject",
                "@id": "https://cabschennai.in/contact#logo",
                "url": "https://cabschennai.in/logo.png",
                "width": "250",
                "height": "60",
                "caption": "City Cabs Chennai Logo"
              },
              {
                "@type": "AggregateRating",
                "@id": "https://cabschennai.in/contact#rating",
                "itemReviewed": { "@id": "https://cabschennai.in/contact#localbusiness" },
                "ratingValue": "4.8",
                "bestRating": "5",
                "worstRating": "1",
                "ratingCount": "350"
              }
            ]
          })}
        </script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16 border-b-4 border-primary">
            <div className="container mx-auto px-4">
              <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 text-primary">
                Contact City Cabs Chennai - Your Trusted Transportation Partner
              </h1>
              <p className="text-xl text-center text-muted-foreground max-w-3xl mx-auto mb-8 text-justify">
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
                            #W 303, 20th St, C-Sector,<br />
                            Anna Nagar West Extension,<br />
                            Chennai, Tamil Nadu 600101, India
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
              <h2 className="text-3xl font-bold text-center mb-4 text-primary">Find City Cabs Chennai on the Map</h2>
              <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto text-justify">
                Located conveniently near Chennai International Airport in Pazhavanthangal. Easy access from all major areas of Chennai including T Nagar, Anna Nagar, Velachery, and OMR. Our strategic location ensures quick pickup for airport transfers and outstation trips.
              </p>
              <div className="w-full h-[500px] rounded-lg overflow-hidden shadow-lg border-2 border-primary/20">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.389!2d80.268477!3d13.0827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDA0JzU3LjgiTiA4MMKwMTYnMDYuNSJF!5e0!3m2!1sen!2sin!4v1637234567890!5m2!1sen!2sin"
                  width="100%" 
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="City Cab Outstation - Chennai Airport Taxi Service Location Map - 12/20, 16th St, Nehru Colony, Pazhavanthangal, Chennai 600061"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-4 text-primary">Frequently Asked Questions - Chennai Taxi Services</h2>
              <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-justify">
                Get answers to common questions about City Cabs Chennai taxi services, airport transfers, outstation trips, vehicle options, booking process, payment methods, and more.
              </p>
              
              <div className="max-w-4xl mx-auto space-y-4">
                <Card className="border-l-4 border-l-primary">
                  <CardHeader>
                    <CardTitle className="text-xl text-primary">What taxi services does City Cabs Chennai offer?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-justify">
                      City Cabs Chennai provides comprehensive taxi services including airport transfers to Chennai International Airport, outstation trips to popular destinations like Pondicherry, Tirupati, Coimbatore, and Bangalore, full-day rentals (12 hours/120 km), half-day rentals (4 hours/40 km), corporate transportation, wedding car rentals, and intercity travel across Tamil Nadu. We operate 24/7 with professional drivers and well-maintained vehicles.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardHeader>
                    <CardTitle className="text-xl text-primary">What types of vehicles are available for booking?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-justify">
                      Our diverse fleet includes Hyundai Aura sedans (4 passengers), Toyota Innova Crysta SUVs (6-7 passengers), and Tempo Traveller maxi cabs (12-17 passengers). All vehicles are air-conditioned, regularly serviced, sanitized, and equipped with GPS tracking for your safety and comfort. Choose the perfect vehicle based on your group size and luggage requirements.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-primary">
                  <CardHeader>
                    <CardTitle className="text-xl text-primary">How do I book a taxi with City Cabs Chennai?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-justify">
                      Booking is quick and easy! Call us at +91 8428297982 for instant booking, message us on WhatsApp for quick quotes, email booking@cabschennai.in with your travel details, or use our online booking form on this website. We accept advance bookings and provide immediate confirmation with driver details sent to your phone and email.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardHeader>
                    <CardTitle className="text-xl text-primary">What are your taxi rates and pricing structure?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-justify">
                      We offer transparent, competitive pricing with no hidden charges. Sedan rates start at ₹12/km, SUV rates at ₹18/km, and Maxi Cab rates at ₹22/km. Airport transfers have fixed rates based on distance. Outstation trips are calculated based on distance and duration. Driver allowance, toll charges, and parking fees are additional. Request a free quote for accurate pricing tailored to your specific journey.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-primary">
                  <CardHeader>
                    <CardTitle className="text-xl text-primary">What areas does City Cabs Chennai serve?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-justify">
                      Based in Pazhavanthangal near Chennai International Airport, we serve all areas of Chennai including T Nagar, Anna Nagar, Velachery, OMR, Guindy, Adyar, Mylapore, and surrounding suburbs. For outstation trips, we cover Tamil Nadu, Kerala, Karnataka, and Andhra Pradesh. Popular routes include Chennai to Pondicherry, Chennai to Bangalore, Chennai to Coimbatore, Chennai to Tirupati, and Chennai to Madurai.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardHeader>
                    <CardTitle className="text-xl text-primary">Is advance booking required for Chennai taxi services?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-justify">
                      While we accept last-minute bookings based on availability, advance booking is recommended especially during peak seasons, holidays, festivals, weekends, and for outstation trips. Advance booking ensures vehicle availability, better planning, preferred vehicle selection, and confirmed driver assignment. Book at least 24-48 hours in advance for outstation trips and 2-4 hours for local Chennai taxi services.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Live Chat Widget Section */}
          <section className="py-16 bg-gradient-to-r from-secondary/5 to-primary/5 border-y-2 border-primary">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <MessageCircle className="h-16 w-16 text-primary mx-auto mb-4" />
                <h2 className="text-3xl font-bold mb-4 text-primary">Need Immediate Assistance? Chat With Us Now!</h2>
                <p className="text-lg text-muted-foreground mb-8 text-justify">
                  Get instant support through our live chat channels. Whether you need urgent taxi booking, have questions about our services, want to modify an existing booking, or need assistance with your journey, our customer support team is available 24/7 to help you. Connect via WhatsApp for fastest response time or call us directly for immediate booking confirmation.
                </p>
                <div className="grid gap-4 md:grid-cols-2 max-w-2xl mx-auto">
                  <Button size="lg" className="h-16 text-lg bg-primary hover:bg-primary/90" asChild>
                    <a href="https://wa.me/918428297982?text=Hello%20City%20Cabs!%20I%20need%20assistance%20with%20booking." target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-6 w-6" />
                      WhatsApp Live Chat
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" className="h-16 text-lg border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground" asChild>
                    <a href="tel:+918428297982">
                      <Phone className="mr-2 h-6 w-6" />
                      Call Now - 24/7
                    </a>
                  </Button>
                </div>
                <div className="mt-6 p-4 bg-primary/10 rounded-lg border-2 border-primary/20">
                  <p className="text-sm font-semibold text-primary">
                    ⚡ Average Response Time: Under 2 Minutes | Available in English, Tamil & Hindi
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Thank You Section */}
          <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16 border-t-4 border-primary">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl font-bold mb-4 text-primary">Thank You for Choosing City Cabs Chennai!</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6 text-justify">
                We sincerely appreciate your interest in City Cabs Chennai, the leading taxi service provider in Chennai and Tamil Nadu. 
                Whether you're planning an airport transfer, outstation trip, wedding transportation, corporate travel, or daily commute, we're committed to 
                making your journey safe, comfortable, and memorable. Your trust drives us to maintain the highest standards of service, 
                cleanliness, and punctuality. Our professional drivers and well-maintained fleet are ready to serve you 24/7.
              </p>
              <p className="text-base text-muted-foreground max-w-2xl mx-auto mb-8 text-justify">
                Thank you for choosing City Cabs Chennai - where every journey matters. We look forward to serving you and making your travel experience exceptional!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
                  <a href="/#home">Book Your Ride Now</a>
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground" asChild>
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
