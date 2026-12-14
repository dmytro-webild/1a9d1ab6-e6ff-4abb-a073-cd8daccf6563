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
              name: "Booking",
              href: "#booking"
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
              href: "#booking"
            }
          ]}
          cta={{
            text: "Book Your Detail",
            href: "#booking"
          }}
          socials={[
            {
              text: "Instagram (@la.mobiledetailing)",
              href: "https://www.instagram.com/la.mobiledetailing"
            },
            {
              text: "TikTok (@liban473)",
              href: "https://www.tiktok.com/@liban473"
            },
            {
              text: "Facebook (LA Mobile Detailing)",
              href: "https://www.facebook.com/LAMobiledetailing"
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
                  text: "Services & Pricing",
                  href: "#services"
                },
                {
                  text: "Book Online",
                  href: "#booking"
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
                  text: "Instagram (@la.mobiledetailing)",
                  href: "https://www.instagram.com/la.mobiledetailing"
                },
                {
                  text: "TikTok (@liban473)",
                  href: "https://www.tiktok.com/@liban473"
                },
                {
                  text: "Facebook (LA Mobile Detailing)",
                  href: "https://www.facebook.com/LAMobiledetailing"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "iinan9224@gmail.com",
                  href: "mailto:iinan9224@gmail.com"
                },
                {
                  text: "07440 013756",
                  href: "tel:07440013756"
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
