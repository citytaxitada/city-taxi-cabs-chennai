import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const RefundPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Refund Policy - City Cabs Chennai</title>
        <meta name="description" content="Refund Policy for City Cabs Chennai. Learn about our refund process and timelines." />
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow bg-background">
          <div className="container mx-auto px-4 py-16">
            <h1 className="text-4xl font-bold text-foreground mb-8">Refund Policy</h1>
            
            <div className="prose prose-lg max-w-none text-foreground/90 space-y-6">
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Refund Eligibility</h2>
                <p>Refunds are processed based on our cancellation policy terms. The refund amount depends on when the cancellation is made relative to the scheduled pickup time.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Refund Timeline</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Online Payment (Card/UPI):</strong> 5-7 business days</li>
                  <li><strong>Cash Advance:</strong> Bank transfer within 7-10 business days</li>
                  <li><strong>Wallet Credits:</strong> Instant credit to your account</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Refund Method</h2>
                <p>Refunds will be processed through the same payment method used for the original booking. For cash payments, refunds will be made via bank transfer to the account details provided.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Service Issues</h2>
                <p>If you experience service issues such as:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Driver not arriving at pickup location</li>
                  <li>Vehicle condition not meeting standards</li>
                  <li>Significant delays from our end</li>
                </ul>
                <p>Please contact us immediately. We will investigate and may offer a partial or full refund based on the situation.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Processing Fee</h2>
                <p>A payment gateway processing fee of 3.5% (for card/UPI payments) is non-refundable and will be deducted from the refund amount.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Contact for Refunds</h2>
                <p>For refund-related queries, contact us at:</p>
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

export default RefundPolicy;
