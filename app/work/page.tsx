import PageHeader from "@/app/components/pageHeader";
import WorkGrid from "@/app/components/work/workGrid";
import { work } from "@/content/work";

export const metadata = {
  title: "Work · Nate Wong",
};

export default function Work() {
  return (
    <main>
      <PageHeader
        eyebrow="// work"
        header="Work"
        intro="A mix of client websites, frontend builds, and personal projects."
      />
      <WorkGrid items={work} />
    </main>
  );
}
