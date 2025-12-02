import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const CancellationPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Cancellation Policy - City Cabs Chennai</title>
        <meta name="description" content="Cancellation Policy for City Cabs Chennai bookings. Learn about our cancellation terms and charges." />
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow bg-background">
          <div className="container mx-auto px-4 py-16">
            <h1 className="text-4xl font-bold text-foreground mb-8">Cancellation Policy</h1>
            
            <div className="prose prose-lg max-w-none text-foreground/90 space-y-6">
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Free Cancellation</h2>
                <p>Bookings can be cancelled free of charge up to 24 hours before the scheduled pickup time.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Cancellation Charges</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>12-24 hours before pickup:</strong> 25% of the total fare</li>
                  <li><strong>6-12 hours before pickup:</strong> 50% of the total fare</li>
                  <li><strong>Less than 6 hours before pickup:</strong> 75% of the total fare</li>
                  <li><strong>No-show:</strong> 100% of the total fare</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">How to Cancel</h2>
                <p>To cancel your booking, please contact us immediately at:</p>
                <p>Phone: +91 8428297982<br/>Email: booking@cabschennai.in</p>
                <p>Please provide your booking reference number when cancelling.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Driver Cancellation</h2>
                <p>If we cancel your booking due to unavailability of vehicles or any other reason from our side, you will receive a full refund within 5-7 business days.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Force Majeure</h2>
                <p>In case of circumstances beyond our control (natural disasters, strikes, etc.), both parties may cancel without penalty.</p>
              </section>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default CancellationPolicy;
