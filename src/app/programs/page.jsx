import { Icon, PageSection, PageTitle } from "@/components/ui";

export const metadata = {
  title: "Programs",
  description:
    "NYI focus areas and current projects: youth mentorship, cross-border football, youth-led climate action and medical camps in Moyale.",
};

const FOCUS_AREAS = [
  { title: "Youth Empowerment", icon: "fa-users", desc: "Building capacity and creating opportunities for young people" },
  { title: "Climate Action", icon: "fa-leaf", desc: "Promoting environmental conservation and sustainable practices" },
  { title: "Advocacy", icon: "fa-bullhorn", desc: "Amplifying youth voices in policy-making and governance" },
  { title: "Mental Health", icon: "fa-heart", desc: "Supporting mental wellness and psychological well-being" },
  { title: "Community Health and Wellness", icon: "fa-kit-medical", desc: "Improving access to healthcare services and promoting community wellness" },
];

const PROJECTS = [
  {
    title: "Youth Mentorship Project",
    location: "Moyale Vocational Training Centre",
    desc: "Empowering youth through skills development and career guidance at the vocational training centre.",
    icon: "fa-graduation-cap",
  },
  {
    title: "Cross Border Football Tournament",
    location: "Moyale",
    desc: "Fostering peace and unity through sports across the Kenya-Ethiopia border.",
    icon: "fa-futbol",
  },
  {
    title: "Youth-Led Climate Action",
    location: "Moyale",
    desc: "Engaging youth in environmental conservation and sustainable practices.",
    icon: "fa-seedling",
  },
  {
    title: "Medical Camps in Moyale",
    location: "Moyale Community Centers",
    desc: "Providing essential healthcare services and health education to underserved communities.",
    icon: "fa-hospital",
  },
];

export default function ProgramsPage() {
  return (
    <PageSection>
      <PageTitle>Our Focus Areas</PageTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
        {FOCUS_AREAS.map((item) => (
          <div
            key={item.title}
            className="bg-brand-light p-6 rounded-lg text-center hover:shadow-lg transition-shadow"
          >
            <Icon name={item.icon} className="text-4xl text-brand-gold mb-4" />
            <h3 className="text-xl font-bold mb-2 font-montserrat">{item.title}</h3>
            <p className="text-gray-600 font-raleway">{item.desc}</p>
          </div>
        ))}
      </div>

      <h2 className="text-3xl font-bold text-center font-montserrat mb-12 text-brand-gold">
        Our Current Projects
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {PROJECTS.map((project) => (
          <div
            key={project.title}
            className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="text-center mb-6">
              <Icon name={project.icon} className="text-4xl text-brand-gold" />
            </div>
            <h3 className="text-xl font-bold mb-2 font-montserrat text-center">
              {project.title}
            </h3>
            <p className="text-brand-gold font-raleway text-center mb-4">{project.location}</p>
            <p className="text-gray-600 font-raleway text-center">{project.desc}</p>
          </div>
        ))}
      </div>
    </PageSection>
  );
}
