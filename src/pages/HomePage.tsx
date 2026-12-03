import HeroStatsTakeover from "@/components/sections/hero/HeroStatsTakeover";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import PricingLineColumns from "@/components/sections/pricing/PricingLineColumns";
import GalleryRadialArc from "@/components/sections/gallery/GalleryRadialArc";
import TestimonialHighlightSkip from "@/components/sections/testimonial/TestimonialHighlightSkip";
import FaqHighlightRows from "@/components/sections/faq/FaqHighlightRows";
import CtaCheckerFlag from "@/components/sections/statement/CtaCheckerFlag";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="HeroStatsTakeover" data-webild-section-id="HeroStatsTakeover-1" data-section="home">
        <HeroStatsTakeover
          title="WE RESTORE CARS TO PERFECTION"
          description="Premium mobile car detailing delivered directly to your doorstep in Belfast. Professional showroom quality results."
          stats={[
            {
              value: "500+",
              label: "Cars Detailed"
            },
            {
              value: "100%",
              label: "Satisfaction"
            },
            {
              value: "5.0",
              label: "Average Rating"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/front-view-lights-brand-new-car_23-2148510550.jpg"
          imageAlt="car headlight close up"
          primaryButton={{
            text: "Book Your Detail",
            href: "#cta-checker-flag-1"
          }}
          secondaryButton={{
            text: "Explore Services",
            href: "#services"
          }}
        />
      </div>

      <div id="services" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="services" data-scene>
        <FeaturesRideAlongRows
          title="Bespoke packages for every vehicle"
          items={[
            {
              title: "Mini Valet",
              description: "Safe exterior wash, tyre shine, glass cleaning, and light interior vacuuming.",
              meta: "From £45",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/man-wash-car-using-shampoo_1150-6983.jpg",
              imageAlt: "Man wash car using shampoo"
            },
            {
              title: "Deep Clean",
              description: "Full interior extraction, steam cleaning, odour removal, and carpet shampooing.",
              meta: "From £110",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193595.jpg",
              imageAlt: "Close up on car care process"
            },
            {
              title: "Paint Correction",
              description: "Machine polishing to eliminate swirl marks and light scratches for high gloss.",
              meta: "From £250",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/selective-focus-shot-man-cleaning-car-s-back-headlight-with-microfiber-cloth_181624-46344.jpg",
              imageAlt: "Selective focus shot of a man cleaning cars back headlight with a microfiber cloth"
            },
            {
              title: "Ceramic Protection",
              description: "Long-lasting hydrophobic ceramic coating providing high gloss and UV defence.",
              meta: "From £350",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-person-cleaning-car-interior_23-2148194086.jpg",
              imageAlt: "Close up of person cleaning car interior"
            },
            {
              title: "Engine Bay Detail",
              description: "Deep degreasing, steam rinse, and protective plastic dressing for clean engine bays.",
              meta: "From £60",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/waiting-client-repairing-is-done-black-keys-leaning-hood-automobile_146671-16578.jpg",
              imageAlt: "Waiting for the client. Repairing is done. Black keys leaning under the hood of automobile"
            },
            {
              title: "Headlight Restoration",
              description: "Wet sanding cloudy lenses back to crystal clear visibility with UV sealant.",
              meta: "From £65",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193568.jpg",
              imageAlt: "Close up on car care process"
            }
          ]}
          viewText="Book"
        />
      </div>

      <div id="pricing-line-columns" data-webild-section="PricingLineColumns" data-webild-section-id="PricingLineColumns-1" data-section="pricing-line-columns">
        <PricingLineColumns
          title="Belfast detailing packages & pricing"
          items={[
            {
              name: "Mini Valet",
              price: "From £45",
              period: "per vehicle",
              description: "Essential exterior wash and interior refresh delivered directly to your Belfast address.",
              features: [
                "Hand wash & dry exterior",
                "Wheel & tyre dressing",
                "Basic interior vacuum",
                "Glass cleaned inside & out"
              ],
              cta: {
                text: "Book Mini Valet",
                href: "#cta-checker-flag-1"
              },
              featured: false
            },
            {
              name: "Deep Clean",
              price: "From £110",
              period: "per vehicle",
              description: "Complete interior carpet steam extraction, seat shampooing, and comprehensive exterior detail.",
              features: [
                "Full interior steam clean",
                "Carpet & seat shampoo",
                "Odour & stain removal",
                "Engine bay cleaning option"
              ],
              cta: {
                text: "Book Deep Clean",
                href: "#cta-checker-flag-1"
              },
              featured: true
            },
            {
              name: "Ceramic Protect",
              price: "From £350",
              period: "per vehicle",
              description: "Multi-stage paint correction with durable hydrophobic ceramic coating for showroom shine.",
              features: [
                "Swirl & scratch removal",
                "Multi-stage machine polish",
                "Hydrophobic paint shield",
                "Long-lasting high gloss"
              ],
              cta: {
                text: "Book Ceramic",
                href: "#cta-checker-flag-1"
              },
              featured: false
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryRadialArc" data-webild-section-id="GalleryRadialArc-1" data-section="gallery" data-gallery>
        <GalleryRadialArc
          title="Gallery"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/service-worker-painting-car-auto-service_23-2149487037.jpg",
              imageAlt: "Service worker painting car in auto service"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/auto-service-salon-doign-car-wrapping_23-2149593856.jpg",
              imageAlt: "Auto service salon doign car wrapping"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/headlights-lamp-car_74190-2805.jpg",
              imageAlt: "red car headlight detail"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/man-polish-car-garage_1157-26066.jpg",
              imageAlt: "Man polish a car in a garage"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-man-fashion-clothes-washing-car-car-wash-station-using-high-pressure-water-machine-man-wearing-white-t-shirt-jeans_1157-49902.jpg",
              imageAlt: "Young man in fashion clothes washing car at car wash station using high pressure water machine. Man wearing white t-shirt and jeans"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/headlights-car_1232-2141.jpg",
              imageAlt: "black car headlight detail"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/male-painter-hazmat-suit-inside-car-shop_23-2149750038.jpg",
              imageAlt: "Male painter in hazmat suit inside car shop"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/modern-rear-light-new-white-automobile_23-2147963024.jpg",
              imageAlt: "white car taillight detail"
            }
          ]}
        />
      </div>

      <div id="testimonial-highlight-skip" data-webild-section="TestimonialHighlightSkip" data-webild-section-id="TestimonialHighlightSkip-1" data-section="testimonial-highlight-skip">
        <TestimonialHighlightSkip
          title="Trusted by car owners across Belfast"
          ariaLabel="Customer testimonials carousel"
          interval={6000}
          items={[
            {
              name: "Katie Kelly",
              role: "BMW M4 Owner",
              quote: "The paint correction eliminated years of swirl marks. *Looks better than the day* I collected it.",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-sport-girl_1157-7960.jpg",
              imageAlt: "beautiful sport girl"
            },
            {
              name: "Daniel Reid",
              role: "Range Rover Owner",
              quote: "The interior deep clean removed every trace of pet hair. *Impeccable service right at my door.*",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-indian-beard-man-black-leather-jacket-sunglasses-against-business-suv-car-india-model-posed-outdoor-streets-city_627829-2679.jpg",
              imageAlt: "Stylish indian beard man at black leather jacket and sunglasses against business suv car India model posed outdoor at streets of city"
            },
            {
              name: "Grace Patel",
              role: "Audi S5 Owner",
              quote: "Ceramic protection is fantastic. *Water sheets off immediately* and washing the car takes half the time.",
              imageSrc: "https://img.b2bpic.net/free-photo/sexy-blond-female-black-costume-sits-round-black-chair-empty-room_613910-8198.jpg",
              imageAlt: "Sexy blond female in a black costume sits on a round black chair in  empty room."
            },
            {
              name: "Liam Bennett",
              role: "Porsche 911 Owner",
              quote: "Arrived on time at my driveway and spent four hours *perfecting every corner* of the car.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193567.jpg",
              imageAlt: "man inspecting car paint finish"
            },
            {
              name: "Rachel Ramirez",
              role: "Mercedes-AMG Owner",
              quote: "The wheels and engine bay look brand new. *Outstanding attention to detail* right at my home.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-choosimng-car-car-showroom_1303-26304.jpg",
              imageAlt: "Young woman choosimng a car in a car showroom"
            }
          ]}
        />
      </div>

      <div id="faq-highlight-rows" data-webild-section="FaqHighlightRows" data-webild-section-id="FaqHighlightRows-1" data-section="faq-highlight-rows">
        <FaqHighlightRows
          title="Frequently asked questions"
          ariaLabel="Frequently asked questions about our mobile car detailing service"
          items={[
            {
              title: "Do you come directly to my location in Belfast?",
              description: "Yes, we operate a fully equipped mobile detailing unit covering Belfast and surrounding areas. We bring our professional setup to your home or workplace."
            },
            {
              title: "How long does a deep clean service take?",
              description: "Typically 3 to 5 hours depending on the size and initial condition of your vehicle. Complete paint correction and ceramic protection packages require additional time."
            },
            {
              title: "Do you require access to water or electricity?",
              description: "We bring specialized mobile equipment with us, though access to a standard household power socket is preferred for high-powered steam extraction."
            },
            {
              title: "Is ceramic paint protection worth the investment?",
              description: "Yes. Ceramic coating creates a durable protective chemical barrier that delivers intense gloss, repels water and grime, and simplifies routine washing for years."
            }
          ]}
        />
      </div>

      <div id="cta-checker-flag-1" data-webild-section="CtaCheckerFlag" data-webild-section-id="CtaCheckerFlag-1" data-section="cta-checker-flag-1">
        <CtaCheckerFlag
          title="Ready to give your vehicle a showroom detail?"
          primaryCta={{
            text: "Email to book",
            href: "mailto:iinan9224@gmail.com"
          }}
          secondaryCta={{
            text: "Call 07440 013756",
            href: "tel:07440013756"
          }}
        />
      </div>
    </>
  );
}
