import Image from "next/image";
import { Icon, PageSection, PageTitle, SectionTitle } from "@/components/ui";

export const metadata = {
  title: "About Us",
  description:
    "Mission, vision, core values and guiding principles of Northern Youth Initiative, a community-based organization in Moyale, Kenya.",
};

const VALUES = [
  { title: "Integrity", icon: "fa-heart", desc: "Maintaining highest ethical standards in all our operations" },
  { title: "Innovation", icon: "fa-lightbulb", desc: "Embracing creative solutions to community challenges" },
  { title: "Inclusivity", icon: "fa-users", desc: "Ensuring equal participation and representation" },
  { title: "Impact", icon: "fa-star", desc: "Creating measurable positive change in communities" },
];

const PRINCIPLES = [
  "Youth-led development and decision making",
  "Environmental sustainability in all operations",
  "Cultural preservation and indigenous knowledge",
  "Gender equality and women empowerment",
  "Transparency and accountability",
  "Community participation and ownership",
];

export default function AboutPage() {
  return (
    <PageSection className="bg-brand-light">
      <PageTitle>About Us</PageTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        <div className="relative h-[400px] rounded-lg shadow-xl overflow-hidden">
          <Image
            src="https://ucarecdn.com/d4ab2354-688b-4e1e-bf24-a831c4bba076/-/format/auto/"
            alt="Youth participating in environmental conservation activity in Moyale"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-gray-700 font-raleway leading-relaxed mb-6">
            Northern Youth Initiative is a community-based organization dedicated
            to transforming lives in Moyale, Kenya. We work at the grassroots
            level to empower youth, tackle climate challenges, advocate for
            positive change, and promote mental health awareness.
          </p>
          <p className="text-gray-700 font-raleway leading-relaxed mb-6">
            NYI&apos;s operations are concentrated in Moyale, a strategically
            important town located on the Kenya-Ethiopia border. The organization
            also works with communities in the broader border region.
          </p>
          <p className="text-gray-700 font-raleway leading-relaxed">
            Our approach combines local knowledge with innovative solutions to
            create sustainable impact in our community.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold font-montserrat mb-4 text-brand-gold">Our Mission</h2>
          <p className="text-gray-700 font-raleway leading-relaxed">
            To empower youth in Northern Kenya through sustainable development
            initiatives, advocacy, and capacity building, creating positive change
            in our communities while preserving our cultural heritage.
          </p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold font-montserrat mb-4 text-brand-gold">Our Vision</h2>
          <p className="text-gray-700 font-raleway leading-relaxed">
            A thriving Northern Kenya where youth are empowered, resilient, and
            actively participating in sustainable development while maintaining
            their cultural identity.
          </p>
        </div>
      </div>

      <div className="mb-16">
        <SectionTitle>Our Core Values</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((value) => (
            <div key={value.title} className="bg-white p-6 rounded-lg shadow-md text-center">
              <Icon name={value.icon} className="text-3xl text-brand-gold mb-4" />
              <h3 className="text-xl font-bold mb-2 font-montserrat">{value.title}</h3>
              <p className="text-gray-600 font-raleway">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Our Guiding Principles</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRINCIPLES.map((principle) => (
            <div key={principle} className="bg-white p-6 rounded-lg shadow-md flex items-center gap-4">
              <Icon name="fa-circle-check" className="text-brand-gold text-xl" />
              <p className="font-raleway text-gray-700">{principle}</p>
            </div>
          ))}
        </div>
      </div>
    </PageSection>
  );
}
