import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy - City Cabs Chennai</title>
        <meta name="description" content="Privacy Policy for City Cabs Chennai. Learn how we collect, use, and protect your personal information." />
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow bg-background">
          <div className="container mx-auto px-4 py-16">
            <h1 className="text-4xl font-bold text-foreground mb-8">Privacy Policy</h1>
            
            <div className="prose prose-lg max-w-none text-foreground/90 space-y-6">
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Information We Collect</h2>
                <p>We collect information you provide directly to us when booking a cab, including your name, email address, phone number, pickup and drop-off locations, and payment information.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">How We Use Your Information</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>To process and manage your bookings</li>
                  <li>To communicate with you about your trips</li>
                  <li>To send booking confirmations and reminders</li>
                  <li>To improve our services</li>
                  <li>To comply with legal obligations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Data Security</h2>
                <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Sharing Your Information</h2>
                <p>We do not sell your personal information. We may share your information with drivers assigned to your booking and third-party service providers who assist us in operating our business.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Your Rights</h2>
                <p>You have the right to access, correct, or delete your personal information. Contact us at booking@cabschennai.in for any privacy-related requests.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Contact Us</h2>
                <p>If you have questions about this Privacy Policy, please contact us at:</p>
                <p>Email: booking@cabschennai.in<br/>Phone: +91 8428297982</p>
              </section>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default PrivacyPolicy;
