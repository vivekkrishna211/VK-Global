import { Seo } from "../components/common/Seo";
import { PageBanner } from "../components/common/PageBanner";
import { Container } from "../components/common/Container";
import { Button } from "../components/common/Button";
import { Link } from "react-router-dom";

const links = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Expertise", to: "/expertise" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function NotFound() {
  return (
    <>
      <Seo title="Page Not Found — V K Global" description="The page you requested could not be found." path="/404" />
      <PageBanner
        crumb="Error 404"
        title={
          <>
            Page <em>Not</em> Found.
          </>
        }
        lead="The page you are looking for doesn't exist or may have moved. Use the links below to find your way back."
      />
      <section className="bg-white">
        <Container className="py-20 text-center lg:py-24">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button to="/" arrow>
              Back to Home
            </Button>
            <Button to="/contact" variant="secondary" arrow>
              Contact V K Global
            </Button>
          </div>
          <nav aria-label="Popular pages" className="mx-auto mt-14 max-w-2xl">
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="block rounded-lg border border-line px-4 py-3 text-sm font-medium text-navy transition-colors hover:border-navy/40"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>
    </>
  );
}
