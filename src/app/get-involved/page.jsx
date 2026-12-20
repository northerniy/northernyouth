import GetInvolvedTabs from "@/components/GetInvolvedTabs";
import { PageSection, PageTitle } from "@/components/ui";

export const metadata = {
  title: "Get Involved",
  description: "Volunteer, donate via M-Pesa, or partner with Northern Youth Initiative.",
};

export default function GetInvolvedPage() {
  return (
    <PageSection className="bg-brand-light">
      <PageTitle>Get Involved</PageTitle>
      <GetInvolvedTabs />
    </PageSection>
  );
}
