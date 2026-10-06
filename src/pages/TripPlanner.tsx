import { lazy, Suspense } from "react";
import Header from "@/components/Header";
import { Helmet } from "react-helmet";
import { TripPlannerBuilder } from "@/components/planner/TripPlannerBuilder";
const Footer = lazy(() => import("@/components/Footer"));

const TripPlanner = () => (
  <>
    <Helmet>
      <title>Chennai One-Day Trip Planner | City Cabs Chennai</title>
      <meta name="description" content="Plan a one-day Chennai sightseeing trip: pick places, get an optimised road route and see the matching local cab package fare." />
      <link rel="canonical" href="https://cabschennai.in/trip-planner" />
    </Helmet>
    <Header />
    <main className="container py-6">
      <h1 className="text-2xl md:text-3xl font-bold">Plan Your Trip — Chennai, One Day</h1>
      <p className="text-muted-foreground mt-1 mb-4">
        Choose a start point and the places you want to see. We build the road route and show the matching local package.
      </p>
      <TripPlannerBuilder />
    </main>
    <Suspense fallback={null}><Footer /></Suspense>
  </>
);

export default TripPlanner;
