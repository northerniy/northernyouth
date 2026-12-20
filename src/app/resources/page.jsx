import Image from "next/image";
import { Icon, PageSection, PageTitle } from "@/components/ui";

export const metadata = {
  title: "Resources & Blog",
  description: "Stories, articles and resources from Northern Youth Initiative.",
};

const POSTS = [
  {
    title: "Mitigating Conflicts Through Youth Engagement",
    date: "November 5, 2024",
    category: "Featured",
    image: "https://ucarecdn.com/6613c5f2-83bb-4447-88c0-48e2156cd5ce/-/format/auto/",
    description:
      "In an inspiring initiative, the Northern Youth Initiative is spearheading efforts to address cross-border conflicts through strategic youth engagement. Under the leadership of Safia Saro, our organization has implemented a comprehensive program that combines peace-building workshops, cultural exchange programs, and collaborative community projects. The program specifically targets youth from both sides of the Kenya-Ethiopia border, fostering understanding and cooperation through shared experiences and dialogue. Key achievements include the establishment of youth-led peace committees, regular cross-border sports tournaments, and joint environmental conservation projects that bring together young people from different communities. This innovative approach not only addresses immediate conflict resolution needs but also builds lasting relationships and networks that contribute to sustainable peace in the region.",
    author: "Safia Saro",
    contentPreview: "Highlights of our approach to peace-building through youth engagement:",
    highlights: [
      "Cross-border youth peace committees",
      "Cultural exchange initiatives",
      "Joint community development projects",
      "Sports for peace programs",
      "Environmental conservation partnerships",
    ],
  },
];

export default function ResourcesPage() {
  return (
    <PageSection className="bg-brand-light">
      <PageTitle>Resources &amp; Blog</PageTitle>
      <div className="grid grid-cols-1 gap-8">
        {POSTS.map((post) => (
          <article
            key={post.title}
            className="bg-white rounded-lg shadow-lg overflow-hidden max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative h-[400px] md:h-auto min-h-[400px] overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 448px"
                  className="object-cover transform hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-raleway text-brand-gold">{post.category}</span>
                  <span className="text-sm font-raleway text-gray-500">{post.date}</span>
                </div>
                <h2 className="text-2xl font-bold mb-2 font-montserrat text-brand-gold">
                  {post.title}
                </h2>
                <p className="text-gray-600 font-raleway text-sm mb-4">{post.description}</p>
                <div className="mb-4">
                  <p className="text-gray-700 font-raleway text-sm mb-2">{post.contentPreview}</p>
                  <ul className="space-y-2">
                    {post.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center text-gray-600 font-raleway text-sm">
                        <Icon name="fa-circle-check" className="text-brand-gold mr-2" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-sm font-raleway text-gray-500">By {post.author}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </PageSection>
  );
}
