import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Calendar, Clock, MapPin, Phone, Car, Check, AlertCircle } from "lucide-react";
import { useSiteForm } from "@/components/kit/submitForm";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";

const SERVICES = [
  { id: "mini-valet", name: "Mini Valet", price: "From £45", desc: "Exterior wash, tyre shine & interior vacuum" },
  { id: "deep-clean", name: "Deep Clean", price: "From £110", desc: "Full carpet steam extraction & stain removal" },
  { id: "paint-correction", name: "Paint Correction", price: "From £250", desc: "Machine polish swirl & scratch removal" },
  { id: "ceramic-protection", name: "Ceramic Protection", price: "From £350", desc: "Durable hydrophobic paint shield coating" },
  { id: "engine-bay", name: "Engine Bay Detail", price: "From £60", desc: "Degreasing, steam rinse & protective dressing" },
];

const TIME_SLOTS = [
  "Morning (08:00 - 11:00)",
  "Midday (11:00 - 14:00)",
  "Afternoon (14:00 - 17:00)",
  "Evening (17:00 - 19:00)",
];

export default function BookingSection() {
  const [selectedService, setSelectedService] = useState(SERVICES[1].name);
  const form = useSiteForm();
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <section id="booking" aria-label="Book a Mobile Detailing Service" className="relative bg-background py-[var(--section-space)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-[clamp(2rem,4vw,3.5rem)]">
        <div className="flex flex-col items-center text-center max-w-3xl">
          <div className="mb-3 flex items-center gap-2 text-xs font-[family-name:var(--font-heading)] uppercase tracking-wider text-accent">
            <div aria-hidden="true" className="size-1.5 bg-accent" />
            <span>Instant Online Booking</span>
          </div>
          <MaskedLineReveal
            tag="h2"
            text="Book Your Detailing Slot"
            from="110%"
            duration={0.6}
            stagger={0.04}
            ease={[0.16, 1, 0.3, 1]}
            className="max-w-[20ch] text-balance text-center text-[length:var(--text-h1)] leading-[1.1] [overflow-wrap:anywhere]"
          />
          <p className="mt-4 max-w-[40em] text-balance text-center text-[length:var(--text-body)] leading-[1.4] text-muted-foreground">
            Select your service package, choose your date & time, and provide your address. We deliver premium mobile car care straight to your driveway in Belfast.
          </p>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: kit.distance }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: kit.ease }}
          className="w-full max-w-4xl border border-foreground/10 bg-muted/20 p-6 sm:p-10 rounded-[var(--radius-card)] shadow-2xl relative"
        >
          <div aria-hidden="true" className="absolute inset-x-0 -top-px h-1 bg-accent rounded-t-[var(--radius-card)]" />

          {form.sent ? (
            <div className="text-center py-12 px-4 space-y-6">
              <div className="w-16 h-16 bg-accent/15 text-accent rounded-full flex items-center justify-center mx-auto border border-accent/30">
                <Check className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase text-foreground">
                  Booking Request Received!
                </h3>
                <p className="text-[length:var(--text-body)] text-muted-foreground max-w-lg mx-auto leading-relaxed">
                  Thank you! We have logged your request for <strong className="text-foreground">{selectedService}</strong>. Our team will call your phone number shortly to confirm your exact slot.
                </p>
              </div>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn-secondary group mt-4 inline-flex items-center justify-center"
              >
                <NickhoRollLabel text="Book Another Slot" />
              </button>
            </div>
          ) : (
            <form onSubmit={form.onSubmit} className="space-y-8">
              {form.honeypot}

              {/* Step 1: Select Service */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div aria-hidden="true" className="size-1.5 bg-accent" />
                  <label className="text-xs uppercase font-[family-name:var(--font-heading)] tracking-wider text-foreground">
                    1. Choose Your Detailing Service *
                  </label>
                </div>
                <input type="hidden" name="service" value={selectedService} />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {SERVICES.map((s) => {
                    const isSelected = selectedService === s.name;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedService(s.name)}
                        className={`text-left p-4 rounded-[var(--radius-card)] border transition-all flex flex-col justify-between cursor-pointer ${
                          isSelected
                            ? "border-accent bg-accent/10 shadow-sm"
                            : "border-foreground/10 bg-background/50 hover:border-foreground/30"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="font-[family-name:var(--font-heading)] font-normal text-foreground text-base tracking-wide uppercase">
                              {s.name}
                            </span>
                            <span className="text-xs font-[family-name:var(--font-heading)] text-accent px-2 py-0.5 rounded-[var(--radius-button)] bg-accent/15">
                              {s.price}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
                        </div>
                        <div className="mt-4 flex items-center justify-between pt-2 border-t border-foreground/5">
                          <div className="flex items-center gap-1.5">
                            <div className={`size-1.5 ${isSelected ? "bg-accent" : "bg-foreground/20"}`} />
                            <span className={`text-[11px] uppercase font-[family-name:var(--font-heading)] tracking-wider ${isSelected ? "text-accent" : "text-muted-foreground"}`}>
                              {isSelected ? "Selected" : "Select"}
                            </span>
                          </div>
                          {isSelected && <Check className="w-3.5 h-3.5 text-accent" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Contact Details */}
              <div className="space-y-4 pt-6 border-t border-foreground/10">
                <div className="flex items-center gap-2">
                  <div aria-hidden="true" className="size-1.5 bg-accent" />
                  <label className="text-xs uppercase font-[family-name:var(--font-heading)] tracking-wider text-foreground">
                    2. Your Contact Info *
                  </label>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-name" className="block text-xs text-muted-foreground mb-1.5 font-medium">
                      Full Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. John Smith"
                      className="w-full bg-background border border-foreground/10 rounded-[var(--radius-button)] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="booking-phone" className="block text-xs text-muted-foreground mb-1.5 font-medium">
                      Phone Number * (To confirm booking)
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="booking-phone"
                        type="tel"
                        name="phone"
                        required
                        placeholder=""
                        className="w-full bg-background border border-foreground/10 rounded-[var(--radius-button)] pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3: Location & Time */}
              <div className="space-y-4 pt-6 border-t border-foreground/10">
                <div className="flex items-center gap-2">
                  <div aria-hidden="true" className="size-1.5 bg-accent" />
                  <label className="text-xs uppercase font-[family-name:var(--font-heading)] tracking-wider text-foreground">
                    3. Location & Desired Time *
                  </label>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-3">
                    <label htmlFor="booking-address" className="block text-xs text-muted-foreground mb-1.5 font-medium">
                      Driveway / Location Address in Belfast *
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="booking-address"
                        type="text"
                        name="address"
                        required
                        placeholder="House / Street Name, Area, Belfast Postcode"
                        className="w-full bg-background border border-foreground/10 rounded-[var(--radius-button)] pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="booking-date" className="block text-xs text-muted-foreground mb-1.5 font-medium">
                      Preferred Date *
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="booking-date"
                        type="date"
                        name="date"
                        required
                        className="w-full bg-background border border-foreground/10 rounded-[var(--radius-button)] pl-10 pr-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-time" className="block text-xs text-muted-foreground mb-1.5 font-medium">
                      Preferred Time Slot *
                    </label>
                    <div className="relative">
                      <Clock className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        id="booking-time"
                        name="time_slot"
                        required
                        className="w-full bg-background border border-foreground/10 rounded-[var(--radius-button)] pl-10 pr-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors appearance-none cursor-pointer"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot} className="bg-background text-foreground">
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 4: Vehicle & Notes */}
              <div className="space-y-4 pt-6 border-t border-foreground/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-vehicle" className="block text-xs text-muted-foreground mb-1.5 font-medium">
                      Vehicle Make / Model (Optional)
                    </label>
                    <div className="relative">
                      <Car className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="booking-vehicle"
                        type="text"
                        name="vehicle"
                        placeholder="e.g. BMW M4, Audi A4, Range Rover"
                        className="w-full bg-background border border-foreground/10 rounded-[var(--radius-button)] pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="booking-notes" className="block text-xs text-muted-foreground mb-1.5 font-medium">
                      Additional Notes / Special Requests (Optional)
                    </label>
                    <input
                      id="booking-notes"
                      type="text"
                      name="notes"
                      placeholder="e.g. Pet hair removal required, tight parking space"
                      className="w-full bg-background border border-foreground/10 rounded-[var(--radius-button)] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    />
                  </div>
                </div>
              </div>

              {form.failed && (
                <div className="p-4 rounded-[var(--radius-card)] bg-destructive/15 border border-destructive/30 text-destructive flex items-center gap-3 text-sm">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <span>{form.error || "Something went wrong. Please check your network and try again."}</span>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-4 flex flex-col items-start gap-3">
                <button
                  type="submit"
                  disabled={form.sending}
                  className="btn-primary group w-full sm:w-auto px-8 py-4 text-base uppercase font-normal tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <NickhoRollLabel text={form.sending ? "Submitting Booking..." : "Confirm & Book Automatically"} />
                </button>
                <p className="text-xs text-muted-foreground">
                  No payment required upfront. We will call your number to confirm details and confirm your driveway appointment.
                </p>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}