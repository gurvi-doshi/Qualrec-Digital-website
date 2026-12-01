import Button from "@/components/ui/Button";

export const metadata = {
  title: "Page Not Found",
  description: "The page you’re looking for may have moved or no longer exists.",
};

export default function NotFound() {
  return (
    <section className="py-28">
      <div className="container-x text-center">
        <p className="font-heading text-7xl font-semibold text-electric">404</p>
        <h1 className="mt-4 text-3xl font-semibold">Page not found.</h1>
        <p className="mx-auto mt-3 max-w-md text-charcoal/80">The page you’re looking for may have moved or no longer exists.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/">Back to Home</Button>
          <Button href="/contact" variant="outline">Contact Us</Button>
        </div>
      </div>
    </section>
  );
}
