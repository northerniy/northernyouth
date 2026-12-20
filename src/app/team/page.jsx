import Image from "next/image";
import { Icon, PageSection, PageTitle, SectionTitle } from "@/components/ui";

export const metadata = {
  title: "Our Team",
  description: "The board, executive leadership and staff of Northern Youth Initiative.",
};

// Optional per-person fields: image, linkedin, twitter (full URLs).
// Social icons only render when a real URL is provided.
const GROUPS = [
  {
    title: "Board of Directors",
    columns: "md:grid-cols-3",
    members: [
      {
        name: "Mr Galgalo Boru",
        role: "Board Chair",
        image: "https://ucarecdn.com/9a380795-1363-409c-a6c0-9ad4d1c92a9b/-/format/auto/",
      },
      {
        name: "Muhammad Mohammed",
        role: "Vice-Chairperson",
        image: "https://ucarecdn.com/bfb29b16-8dc5-4ae6-97da-1f2c4f099bec/-/format/auto/",
      },
      { name: "Asha Wario", role: "Secretary" },
    ],
  },
  {
    title: "Executive Leadership",
    columns: "md:grid-cols-3",
    members: [
      {
        name: "Safia Saro",
        role: "Executive Director",
        image: "https://ucarecdn.com/073c0121-15ad-4175-8e32-18f1fa037b71/-/format/auto/",
      },
      {
        name: "Nasra Edin Aliow",
        role: "Finance and Administration Director",
        image: "https://ucarecdn.com/0c777589-f2f1-47e6-9f88-7ea5e783e689/-/format/auto/",
      },
      {
        name: "Abdirahim Suleiman Adan",
        role: "Programs Director",
        image: "https://ucarecdn.com/3759ba1f-bd33-4468-98e7-0ac781a0aa4d/-/format/auto/",
      },
    ],
  },
  {
    title: "Staff",
    columns: "md:grid-cols-3 lg:grid-cols-5",
    members: [
      { name: "Daki Wario Dida", role: "Project Officer" },
      { name: "Rahma Edin Dima", role: "Admin Assistant" },
      { name: "Habiba Bontore", role: "Communication and Outreach" },
      { name: "Abdiraham Ibrahim", role: "Community Mobilizer" },
      { name: "Rahma Galma", role: "Partnership and Outreach" },
    ],
  },
];

function MemberCard({ member }) {
  return (
    <div className="text-center">
      <div className="relative w-48 h-48 mx-auto mb-4 overflow-hidden rounded-full bg-gray-200 flex items-center justify-center">
        {member.image ? (
          <Image
            src={member.image}
            alt={`${member.name}, ${member.role}`}
            fill
            sizes="192px"
            className="object-cover"
          />
        ) : (
          <Icon name="fa-user" className="text-4xl text-gray-400" />
        )}
      </div>
      <h3 className="text-xl font-bold mb-2 font-montserrat">{member.name}</h3>
      <p className="text-gray-600 font-raleway">{member.role}</p>
      {(member.linkedin || member.twitter) && (
        <div className="flex justify-center space-x-4 mt-4">
          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on LinkedIn`}
              className="text-brand-purple hover:text-brand-gold"
            >
              <Icon style="fab" name="fa-linkedin" className="text-xl" />
            </a>
          )}
          {member.twitter && (
            <a
              href={member.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on X`}
              className="text-brand-purple hover:text-brand-gold"
            >
              <Icon style="fab" name="fa-x-twitter" className="text-xl" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export default function TeamPage() {
  return (
    <PageSection>
      <PageTitle>Our Team</PageTitle>
      {GROUPS.map((group) => (
        <div key={group.title} className="mb-16 last:mb-0">
          <SectionTitle>{group.title}</SectionTitle>
          <div className={`grid grid-cols-1 ${group.columns} gap-8 justify-items-center`}>
            {group.members.map((member) => (
              <MemberCard key={member.name} member={member} />
            ))}
          </div>
        </div>
      ))}
    </PageSection>
  );
}
