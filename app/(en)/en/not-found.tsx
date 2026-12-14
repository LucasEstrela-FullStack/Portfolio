import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/ui/page-heading";

export default function NotFound() {
  return (
    <>
      <PageHeading
        eyebrow="Error 404"
        title="Page not found"
        description="The address may have changed. Browse the projects or return to the home page."
      />
      <div className="project-actions">
        <Button asChild>
          <Link href="/en/projects">View projects</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link href="/en">Return home</Link>
        </Button>
      </div>
    </>
  );
}
