import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const BestPractices = () => {
  return (
    <>
      <Helmet>
        <title>Best Practices - Cab Booking | City Cabs Chennai</title>
        <meta name="description" content="Best practices for booking and using cab services with City Cabs Chennai. Tips for a smooth and safe journey." />
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow bg-background">
          <div className="container mx-auto px-4 py-16">
            <h1 className="text-4xl font-bold text-foreground mb-8">Best Practices - Cab Booking</h1>
            
            <div className="prose prose-lg max-w-none text-foreground/90 space-y-6">
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Before Booking</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Plan Ahead:</strong> Book at least 24 hours in advance for outstation trips</li>
                  <li><strong>Accurate Details:</strong> Provide correct pickup and drop-off locations</li>
                  <li><strong>Choose Right Vehicle:</strong> Select based on passenger count and baggage</li>
                  <li><strong>Check Pricing:</strong> Review fare details and any additional charges</li>
                  <li><strong>Save Confirmation:</strong> Keep booking reference number handy</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">On Booking Day</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Be Punctual:</strong> Be ready 10-15 minutes before pickup time</li>
                  <li><strong>Verify Driver:</strong> Check driver name and vehicle number before boarding</li>
                  <li><strong>Communication:</strong> Keep your phone charged and accessible</li>
                  <li><strong>Emergency Numbers:</strong> Save our customer support number: +91 8428297982</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">During the Journey</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Seat Belt:</strong> Always wear seat belts</li>
                  <li><strong>Respect Driver:</strong> Treat driver with courtesy and respect</li>
                  <li><strong>Follow Rules:</strong> No smoking or alcohol consumption</li>
                  <li><strong>Route Guidance:</strong> Share preferred routes if you have any</li>
                  <li><strong>Belongings:</strong> Keep valuables with you, not in trunk</li>
                  <li><strong>Stops:</strong> Inform driver in advance if you need breaks</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Safety Tips</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Share trip details with family or friends</li>
                  <li>Verify driver identity before entering the vehicle</li>
                  <li>Sit in the back seat for added safety</li>
                  <li>Report any suspicious behavior immediately</li>
                  <li>Use GPS tracking if available</li>
                  <li>Trust your instincts - if something feels wrong, speak up</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Payment Best Practices</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Get Invoice:</strong> Always request a receipt/invoice</li>
                  <li><strong>Verify Amount:</strong> Check fare matches the booking quote</li>
                  <li><strong>Digital Payment:</strong> Use card/UPI for transaction records</li>
                  <li><strong>Extra Charges:</strong> Clarify any additional charges before payment</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">After the Trip</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Check for belongings before exiting the vehicle</li>
                  <li>Provide feedback about your experience</li>
                  <li>Report any issues within 24 hours</li>
                  <li>Rate your driver to help us improve service</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">For Long Distance Trips</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Carry snacks and water</li>
                  <li>Plan for meal and restroom breaks</li>
                  <li>Inform driver about any special requirements</li>
                  <li>Keep entertainment (books, music) handy</li>
                  <li>Monitor weather and road conditions</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Customer Support</h2>
                <p>For any assistance during your journey, contact us:</p>
                <p>24/7 Helpline: +91 8428297982<br/>Email: booking@cabschennai.in</p>
              </section>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default BestPractices;
