import Image from "next/image";
import HeroCarousel from "@/components/HeroCarousel";
import ScrollRevealText from "@/components/ScrollRevealText";
import { Icon } from "@/components/ui";

const CHALLENGES = [
  "Limited access to quality education and vocational training",
  "High youth unemployment rates",
  "Environmental challenges including deforestation and drought",
  "Cross-border tensions affecting community cohesion",
];

const RESPONSES = [
  "Skills training and mentorship programs at Moyale Vocational Training Centre",
  "Cross-border peace initiatives through sports and cultural exchange",
  "Youth-led environmental conservation projects",
  "Mental health support and community resilience building",
];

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
              <ScrollRevealText className="text-left" start={0.9} end={0.45} text={INTRO[0]} />
              <ScrollRevealText className="text-left md:text-right" start={0.65} end={0.2} text={INTRO[1]} />
            </div>
          </div>
        </section>

        <section className={FULL_SCREEN}>
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 bg-white rounded-lg p-8 md:p-12 shadow-xl">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold font-montserrat mb-4 text-brand-gold">
                  About Moyale
                </h2>
                <p className="text-gray-700 font-raleway mb-4 text-lg">
                  Moyale is a vibrant border town straddling Kenya and Ethiopia,
                  rich in cultural diversity and youthful energy. However, our
                  community faces significant challenges:
                </p>
                <ul className="space-y-3 text-gray-700 font-raleway text-lg">
                  {CHALLENGES.map((text) => (
                    <li key={text} className="flex items-start">
                      <Icon name="fa-circle" className="text-brand-gold text-xs mt-2.5 mr-3" />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold font-montserrat mb-4 text-brand-gold">
                  Our Impact
                </h2>
                <p className="text-gray-700 font-raleway mb-4 text-lg">
                  Northern Youth Initiative (NYI) is addressing these challenges
                  through:
                </p>
                <ul className="space-y-3 text-gray-700 font-raleway text-lg">
                  {RESPONSES.map((text) => (
                    <li key={text} className="flex items-start">
                      <Icon name="fa-circle-check" className="text-brand-gold text-lg mt-1 mr-3" />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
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
      </div>
    </>
  );
}
