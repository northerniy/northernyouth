import InquiryForm from "@/components/InquiryForm";
import { Icon } from "@/components/ui";
import { CONTACT } from "@/lib/site";

const FIELDS = [
  { name: "name", label: "Your Name", type: "text", required: true },
  { name: "email", label: "Your Email", type: "email", required: true },
  { name: "message", label: "Your Message", type: "textarea", required: true },
];

const DETAILS = [
  { icon: "fa-envelope", label: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: "fa-phone", label: CONTACT.phone, href: `tel:${CONTACT.phone}` },
  { icon: "fa-location-dot", label: CONTACT.location },
];

// Contact block shown as the last section of the home page (#contact).
export default function ContactSection({ className = "" }) {
  return (
    <section id="contact" className={`scroll-mt-16 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 w-full">
        <div className="bg-white rounded-lg p-8 md:p-12 shadow-xl">
          <h2 className="text-2xl md:text-3xl font-bold font-montserrat mb-10 text-brand-gold text-center">
            Get In Touch
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {DETAILS.map((d) => (
                  <div key={d.icon} className="text-center">
                    <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold/15">
                      <Icon name={d.icon} className="text-xl text-brand-gold" />
                    </span>
                    {d.href ? (
                      <a href={d.href} className="block font-raleway hover:text-brand-gold break-words">
                        {d.label}
                      </a>
                    ) : (
                      <p className="font-raleway">{d.label}</p>
                    )}
                  </div>
                ))}
              </div>
              <InquiryForm formType="contact" fields={FIELDS} submitLabel="Send Message" />
            </div>
            <div className="w-full h-[400px] lg:h-auto lg:min-h-[480px] rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15906.851750772675!2d39.0472873!3d3.5252759!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x17938f90137a8f59%3A0xf41f4a0bf9688aa1!2sMoyale%2C%20Kenya!5e0!3m2!1sen!2sus!4v1674284512345!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Map showing location of Moyale, Kenya"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
