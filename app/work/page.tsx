import PageHeader from "@/app/components/pageHeader";

export const metadata = {
  title: "Work · Nate Wong",
};

export default function Work() {
  return (
    <main>
      <PageHeader
        eyebrow="// work"
        header="Work"
        intro="Client work, personal projects, and notes on what I’m building and learning. Newest first."
      />
    </main>
  );
}
