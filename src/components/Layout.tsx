import { Outlet } from "react-router-dom";
import NavbarYellowTile from "@/components/navbars/NavbarYellowTile";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="yellow" data-card="ink" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarYellowTile
          brand="LA Mobile Detailing"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Gallery",
              href: "#gallery"
            },
            {
              name: "FAQ",
              href: "#faq-highlight-rows"
            },
            {
              name: "Contact",
              href: "#cta-checker-flag-1"
            }
          ]}
          cta={{
            text: "Book Your Detail",
            href: "#cta-checker-flag-1"
          }}
          socials={[
            {
              text: "Instagram",
              href: "#"
            },
            {
              text: "Facebook",
              href: "#"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="yellow" data-card="ink" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterColumnLines
          brand="LA Mobile Detailing"
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#home"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Transformations",
                  href: "#gallery"
                },
                {
                  text: "FAQ",
                  href: "#faq-highlight-rows"
                }
              ]
            },
            {
              title: "Socials",
              links: [
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "Facebook",
                  href: "#"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "info@lamobiledetailing.co.uk",
                  href: "mailto:info@lamobiledetailing.co.uk"
                },
                {
                  text: "+447700900123",
                  href: "tel:+447700900123"
                }
              ]
            }
          ]}
          credit={{
            text: "© 2026 LA Mobile Detailing",
            href: "#home"
          }}
          legalLinks={[
            {
              text: "Privacy policy",
              href: "#"
            },
            {
              text: "Terms of service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
