import Image from "next/image";
import { PageSection, PageTitle } from "@/components/ui";

export const metadata = {
  title: "Gallery",
  description: "Photos from Northern Youth Initiative programs, medical camps and community activities.",
};

const PHOTOS = [
  { image: "https://ucarecdn.com/e5f997bc-498c-4ff4-b490-924609016d1c/-/format/auto/", title: "Youth Sports Program", description: "Sports engagement program for youth development" },
  { image: "https://ucarecdn.com/a6c4eaa2-e40c-4e00-a255-7d2e56c0a34e/-/format/auto/", title: "Environmental Certification", description: "Recognition ceremony for environmental initiatives" },
  { image: "https://ucarecdn.com/e22742d7-7897-4820-a23a-1ff56decf5a0/-/format/auto/", title: "Community Health Program", description: "Healthcare outreach and support services" },
  { image: "https://ucarecdn.com/57e8520d-6ec0-4466-9710-8b5273bc5ad0/-/format/auto/", title: "Leadership Team", description: "Key stakeholders and community leaders" },
  { image: "https://ucarecdn.com/c1cc0d97-020f-4254-9c7a-114ee403d98e/-/format/auto/", title: "Women's Empowerment", description: "Women leaders championing community development" },
  { image: "https://ucarecdn.com/fc407b09-a040-4c43-aa8f-bc969b5a1165/-/format/auto/", title: "Healthcare Support", description: "Medical assistance and community care" },
  { image: "https://ucarecdn.com/084922c5-e306-4dfd-a233-ede58e106208/-/format/auto/", title: "Medical Camp Registration", description: "Participants registering for medical camp services" },
  { image: "https://ucarecdn.com/f95e45cc-79d2-48aa-946c-49cbc6e65a92/-/format/auto/", title: "Medical Camp Services", description: "Medical camp participants receiving healthcare services" },
];

export default function GalleryPage() {
  return (
    <PageSection className="bg-brand-light">
      <PageTitle>Our Gallery</PageTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {PHOTOS.map((item) => (
          <figure
            key={item.image}
            tabIndex={0}
            className="group relative overflow-hidden rounded-lg shadow-lg aspect-[4/3] focus:outline-none focus:ring-2 focus:ring-brand-gold"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transform group-hover:scale-110 transition-transform duration-300"
            />
            <figcaption className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <h2 className="text-white font-montserrat font-bold mb-1">{item.title}</h2>
              <p className="text-white text-sm font-raleway">{item.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </PageSection>
  );
}
