import HeroStatsTakeover from "@/components/sections/hero/HeroStatsTakeover";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import PricingLineColumns from "@/components/sections/pricing/PricingLineColumns";
import GalleryBeforeAfter from "@/components/sections/gallery/GalleryBeforeAfter";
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
          imageSrc="https://img.b2bpic.net/free-photo/photo-infiniti-g37-coupe-outdoors_158538-24739.jpg"
          imageAlt="Photo of Infiniti G37 coupe outdoors"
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

      <div id="gallery" data-webild-section="GalleryBeforeAfter" data-webild-section-id="GalleryBeforeAfter-1" data-section="gallery" data-gallery>
        <GalleryBeforeAfter
          title="BEFORE & AFTER TRANSFORMATIONS"
          subtitle="Drag the interactive slider to experience the dramatic transformation our detailing delivers."
          beforeImageSrc="https://storage.googleapis.com/webild/users/user_3MynJX2C4rXmxt1dLDbwExEpz8M/uploaded-1796332869629-mf8jc6ti.jpg"
          beforeImageAlt="Dirty SUV before detailing treatment"
          afterImageSrc="https://storage.googleapis.com/webild/users/user_3MynJX2C4rXmxt1dLDbwExEpz8M/uploaded-1796332869630-x4khrr8v.jpg"
          afterImageAlt="Glossy black SUV after professional detailing paint gloss"
          seatImageSrc="https://storage.googleapis.com/webild/users/user_3MynJX2C4rXmxt1dLDbwExEpz8M/uploaded-1796332869631-uvda98no.jpg"
          seatImageAlt="Car interior seat upholstery before and after stain extraction cleaning"
          cardImageSrc="https://storage.googleapis.com/webild/users/user_3MynJX2C4rXmxt1dLDbwExEpz8M/uploaded-1796332869631-pubre2sw.jpg"
          cardImageAlt="LA Mobile Detailing business card with social media and contact info"
          socials={[
            {
              platform: "Instagram",
              handle: "@la.mobiledetailing",
              href: "https://www.instagram.com/la.mobiledetailing",
              icon: "instagram"
            },
            {
              platform: "TikTok",
              handle: "@liban473",
              href: "https://www.tiktok.com/@liban473",
              icon: "tiktok"
            },
            {
              platform: "Facebook",
              handle: "LA Mobile Detailing",
              href: "https://www.facebook.com/LAMobiledetailing",
              icon: "facebook"
            }
          ]}
          galleryItems={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MynJX2C4rXmxt1dLDbwExEpz8M/uploaded-1796332869630-x4khrr8v.jpg",
              imageAlt: "Showroom Gloss Black SUV detail result",
              tag: "Paint Gloss"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MynJX2C4rXmxt1dLDbwExEpz8M/uploaded-1796332869631-uvda98no.jpg",
              imageAlt: "Interior seat stain extraction before and after",
              tag: "Interior"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MynJX2C4rXmxt1dLDbwExEpz8M/uploaded-1796332869629-mf8jc6ti.jpg",
              imageAlt: "SUV before detailing exterior mud",
              tag: "Before Detail"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/service-worker-painting-car-auto-service_23-2149487037.jpg",
              imageAlt: "Service worker painting car in auto service",
              tag: "Polishing"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/auto-service-salon-doign-car-wrapping_23-2149593856.jpg",
              imageAlt: "Auto service salon doing car detailing",
              tag: "Protection"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/back-dark-car-with-red-rear-light_23-2147963061.jpg",
              imageAlt: "Back of dark car with red rear light",
              tag: "Ceramic"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/man-polish-car-garage_1157-26066.jpg",
              imageAlt: "Man polishing a sports car",
              tag: "Correction"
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
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-pregnant-woman-opening-car-door_23-2147837510.jpg",
              imageAlt: "Portrait of a young pregnant woman opening car door"
            },
            {
              name: "Daniel Reid",
              role: "Range Rover Owner",
              quote: "The interior deep clean removed every trace of pet hair. *Impeccable service right at my door.*",
              imageSrc: "https://img.b2bpic.net/free-photo/man-white-shirt-wipes-car-car-wash_1157-27340.jpg",
              imageAlt: "Man in a white shirt wipes a car in a car wash"
            },
            {
              name: "Grace Patel",
              role: "Audi S5 Owner",
              quote: "Ceramic protection is fantastic. *Water sheets off immediately* and washing the car takes half the time.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193566.jpg",
              imageAlt: "Close up on car care process"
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
              imageSrc: "https://img.b2bpic.net/free-photo/view-car-wash-from-back-vehicle_23-2148321846.jpg",
              imageAlt: "View to a car wash from back of a vehicle"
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
