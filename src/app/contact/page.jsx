import InquiryForm from "@/components/InquiryForm";
import { Icon, PageSection, PageTitle } from "@/components/ui";
import { CONTACT } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Northern Youth Initiative in Moyale, Kenya.",
};

const FIELDS = [
  { name: "name", label: "Your Name", type: "text", required: true },
  { name: "email", label: "Your Email", type: "email", required: true },
  { name: "message", label: "Your Message", type: "textarea", required: true },
];

export default function ContactPage() {
  return (
    <PageSection>
      <PageTitle>Get In Touch</PageTitle>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Icon name="fa-envelope" className="text-2xl text-brand-gold mb-2" />
              <a href={`mailto:${CONTACT.email}`} className="block font-raleway hover:text-brand-gold break-words">
                {CONTACT.email}
              </a>
            </div>
            <div className="text-center">
              <Icon name="fa-phone" className="text-2xl text-brand-gold mb-2" />
              <a href={`tel:${CONTACT.phone}`} className="block font-raleway hover:text-brand-gold">
                {CONTACT.phone}
              </a>
            </div>
            <div className="text-center">
              <Icon name="fa-location-dot" className="text-2xl text-brand-gold mb-2" />
              <p className="font-raleway">{CONTACT.location}</p>
            </div>
          </div>
          <InquiryForm formType="contact" fields={FIELDS} submitLabel="Send Message" />
        </div>
        <div className="w-full h-[500px] rounded-lg overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15906.851750772675!2d39.0472873!3d3.5252759!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x17938f90137a8f59%3A0xf41f4a0bf9688aa1!2sMoyale%2C%20Kenya!5e0!3m2!1sen!2sus!4v1674284512345!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Map showing location of Moyale, Kenya"
            className="rounded-lg"
          ></iframe>
        </div>
      </div>
    </PageSection>
  );
}
