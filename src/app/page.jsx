import Image from "next/image";
import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";
import ScrollRevealText from "@/components/ScrollRevealText";
import ContactSection from "@/components/ContactSection";
import { Icon } from "@/components/ui";

const CHALLENGES = [
  { icon: "fa-graduation-cap", text: "Limited access to quality education and vocational training" },
  { icon: "fa-briefcase", text: "High youth unemployment rates" },
  { icon: "fa-sun-plant-wilt", text: "Environmental challenges including deforestation and drought" },
  { icon: "fa-people-arrows", text: "Cross-border tensions affecting community cohesion" },
];

const RESPONSES = [
  { icon: "fa-chalkboard-user", text: "Skills training and mentorship programs at Moyale Vocational Training Centre" },
  { icon: "fa-futbol", text: "Cross-border peace initiatives through sports and cultural exchange" },
  { icon: "fa-seedling", text: "Youth-led environmental conservation projects" },
  { icon: "fa-brain", text: "Mental health support and community resilience building" },
];

// One point in the Moyale / Impact card: icon in a soft gold circle + text.
function IconPoint({ icon, children }) {
  return (
    <li className="flex items-start gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-gold/15">
        <Icon name={icon} className="text-brand-gold text-lg" />
      </span>
      <span className="pt-1.5">{children}</span>
    </li>
  );
}

const PARTNERS = [
  { name: "SND Africa", logo: "https://ucarecdn.com/83a154e2-8713-42fd-8151-2ed499b06428/-/format/auto/" },
  { name: "VSO", logo: "https://ucarecdn.com/445e02cf-9c14-4ca4-bbce-a92f5b64ff75/-/format/auto/" },
  { name: "USAID", logo: "https://ucarecdn.com/cb8d8313-83c6-497a-ac1c-9f198e3d3678/-/format/auto/" },
  { name: "FIFA Foundation", logo: "https://ucarecdn.com/5ecd8880-076f-4ae9-8af8-abad6858f3a4/-/format/auto/" },
  { name: "Equity Bank", logo: "https://ucarecdn.com/16d2ec0b-a7ab-4f72-9993-37eea0152eb8/-/format/auto/" },
  { name: "KCB", logo: "https://ucarecdn.com/9f468156-b03c-4387-8646-65a8273471c5/-/format/auto/" },
  { name: "Government of Kenya", logo: "https://ucarecdn.com/60e4fc23-95a8-4876-8a96-494d249d41b9/-/format/auto/" },
  { name: "Marsabit County", logo: "https://ucarecdn.com/4bfa9ec0-2a1e-4d64-a391-f9df945bc11a/-/format/auto/" },
];

const INTRO = [
  "The Northern Youth Initiative (NYI) is a dynamic and impactful Community Based Organization (CBO) operating in the challenging yet promising region of Moyale, Kenya, near the border with Ethiopia. NYI is deeply committed to empowering youth, driving positive change, and fostering sustainable development in this often-marginalized area.",
  "Formerly known as Tubonge Peace Initiative, NYI has a strong track record of promoting peace and dialogue in the region. Notably, the organization played an active role in the Vijana Tubonge Campaign during the 2022 Kenyan General Elections, facilitating Youth to Youth dialogues in Moyale to foster understanding and mitigate conflict. This experience solidified NYI's commitment to youth empowerment and peacebuilding, leading to its evolution and expanded focus as Northern Youth Initiative.",
];

// Each home section fills at least one screen below the 64px nav bar.
const FULL_SCREEN = "min-h-[calc(100svh-4rem)] flex items-center py-16";

export default function HomePage() {
  return (
    <>
      <HeroCarousel />

      <div className="bg-gradient-to-b from-brand-purple to-[#e3f2fd]">
        <section className={FULL_SCREEN}>
          <div className="max-w-7xl mx-auto px-4 w-full text-white">
            <h1 className="text-4xl md:text-6xl font-bold font-montserrat mb-12 text-center">
              Forging Our Future
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 text-lg md:text-xl font-raleway leading-relaxed">
              <ScrollRevealText className="text-left" start={1} end={0.7} text={INTRO[0]} />
              <ScrollRevealText className="text-left md:text-right" start={0.9} end={0.6} text={INTRO[1]} />
            </div>
          </div>
        </section>

        <section className={FULL_SCREEN}>
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 bg-white rounded-lg p-8 md:p-16 shadow-xl">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold font-montserrat mb-6 text-brand-gold flex items-center gap-3">
                  <Icon name="fa-map-location-dot" />
                  About Moyale
                </h2>
                <p className="text-gray-700 font-raleway mb-8 text-lg leading-loose">
                  Moyale is a vibrant border town straddling Kenya and Ethiopia,
                  rich in cultural diversity and youthful energy. However, our
                  community faces significant challenges:
                </p>
                <ul className="space-y-5 text-gray-700 font-raleway text-lg leading-loose">
                  {CHALLENGES.map((item) => (
                    <IconPoint key={item.text} icon={item.icon}>{item.text}</IconPoint>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold font-montserrat mb-6 text-brand-gold flex items-center gap-3">
                  <Icon name="fa-chart-line" />
                  Our Impact
                </h2>
                <p className="text-gray-700 font-raleway mb-8 text-lg leading-loose">
                  Northern Youth Initiative (NYI) is addressing these challenges
                  through:
                </p>
                <ul className="space-y-5 text-gray-700 font-raleway text-lg leading-loose">
                  {RESPONSES.map((item) => (
                    <IconPoint key={item.text} icon={item.icon}>{item.text}</IconPoint>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className={FULL_SCREEN}>
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 lg:items-stretch">
              {/* On large screens the photo stretches to the card's height. */}
              <div className="relative h-[320px] md:h-[480px] lg:h-auto lg:min-h-full rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="https://ucarecdn.com/d4ab2354-688b-4e1e-bf24-a831c4bba076/-/format/auto/"
                  alt="Youth participating in environmental conservation activity in Moyale"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="bg-white rounded-lg p-8 md:p-12 shadow-xl">
                <h2 className="text-2xl md:text-3xl font-bold font-montserrat mb-6 text-brand-gold flex items-center gap-3">
                  <Icon name="fa-people-group" />
                  About Us
                </h2>
                <p className="text-gray-700 font-raleway text-lg leading-loose mb-8">
                  Northern Youth Initiative is a community-based organization
                  dedicated to transforming lives in Moyale, Kenya. We work at the
                  grassroots level to empower youth, tackle climate challenges,
                  advocate for positive change, and promote mental health
                  awareness.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div className="rounded-lg bg-brand-light p-5">
                    <h3 className="font-montserrat font-bold text-brand-purple mb-2 flex items-center gap-2">
                      <Icon name="fa-bullseye" className="text-brand-gold" />
                      Our Mission
                    </h3>
                    <p className="font-raleway text-gray-700 leading-relaxed">
                      To empower youth in Northern Kenya through sustainable
                      development, advocacy, and capacity building.
                    </p>
                  </div>
                  <div className="rounded-lg bg-brand-light p-5">
                    <h3 className="font-montserrat font-bold text-brand-purple mb-2 flex items-center gap-2">
                      <Icon name="fa-eye" className="text-brand-gold" />
                      Our Vision
                    </h3>
                    <p className="font-raleway text-gray-700 leading-relaxed">
                      A thriving Northern Kenya where youth are empowered,
                      resilient, and actively shaping its development.
                    </p>
                  </div>
                </div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-7 py-3 font-raleway text-white hover:bg-brand-gold-dark transition-colors"
                >
                  Read more
                  <Icon name="fa-arrow-right" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className={FULL_SCREEN}>
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="bg-white rounded-lg p-8 md:p-12 shadow-xl">
              <h2 className="text-2xl md:text-3xl font-bold font-montserrat mb-12 text-brand-gold text-center">
                Our Partners
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                {PARTNERS.map((partner) => (
                  <div key={partner.name} className="flex items-center justify-center p-4">
                    <Image
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      width={200}
                      height={80}
                      className="max-h-20 w-auto object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ContactSection className={FULL_SCREEN} />
      </div>
    </>
  );
}
