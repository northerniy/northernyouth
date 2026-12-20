import Image from "next/image";
import HeroCarousel from "@/components/HeroCarousel";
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

export default function HomePage() {
  return (
    <>
    <HeroCarousel />
    <section className="pt-16 pb-16 bg-gradient-to-b from-brand-purple to-[#e3f2fd]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col items-center">
          <div className="text-center text-white mb-16">
            <h1 className="text-4xl md:text-5xl font-bold font-montserrat mb-6">
              Forging Our Future
            </h1>
            <p className="text-lg font-raleway mb-8 max-w-3xl mx-auto">
              The Northern Youth Initiative (NYI) is a dynamic and impactful
              Community Based Organization (CBO) operating in the challenging yet
              promising region of Moyale, Kenya, near the border with Ethiopia.
              NYI is deeply committed to empowering youth, driving positive
              change, and fostering sustainable development in this
              often-marginalized area.
            </p>
            <p className="text-lg font-raleway mb-8 max-w-3xl mx-auto">
              Formerly known as Tubonge Peace Initiative, NYI has a strong track
              record of promoting peace and dialogue in the region. Notably, the
              organization played an active role in the Vijana Tubonge Campaign
              during the 2022 Kenyan General Elections, facilitating Youth to
              Youth dialogues in Moyale to foster understanding and mitigate
              conflict. This experience solidified NYI&apos;s commitment to youth
              empowerment and peacebuilding, leading to its evolution and
              expanded focus as Northern Youth Initiative.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-lg p-8 shadow-xl mb-16">
            <div>
              <h2 className="text-2xl font-bold font-montserrat mb-4 text-brand-gold">
                About Moyale
              </h2>
              <p className="text-gray-700 font-raleway mb-4">
                Moyale is a vibrant border town straddling Kenya and Ethiopia,
                rich in cultural diversity and youthful energy. However, our
                community faces significant challenges:
              </p>
              <ul className="space-y-2 text-gray-700 font-raleway">
                {CHALLENGES.map((text) => (
                  <li key={text} className="flex items-start">
                    <Icon name="fa-circle" className="text-brand-gold text-xs mt-2 mr-2" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold font-montserrat mb-4 text-brand-gold">
                Our Impact
              </h2>
              <p className="text-gray-700 font-raleway mb-4">
                Northern Youth Initiative (NYI) is addressing these challenges
                through:
              </p>
              <ul className="space-y-2 text-gray-700 font-raleway">
                {RESPONSES.map((text) => (
                  <li key={text} className="flex items-start">
                    <Icon name="fa-circle-check" className="text-brand-gold text-lg mr-2" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="w-full bg-white rounded-lg p-8 shadow-xl">
            <h2 className="text-2xl font-bold font-montserrat mb-8 text-brand-gold text-center">
              Our Partners
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {PARTNERS.map((partner) => (
                <div key={partner.name} className="flex items-center justify-center p-4">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width={200}
                    height={64}
                    className="max-h-16 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
