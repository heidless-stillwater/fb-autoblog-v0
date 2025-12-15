import { AutoBlogContainer } from "@/components/autoblog/autoblog-container";
import { PageHeader } from "@/components/shared/page-header";

export default function AutoBlogPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="AutoBlogger"
        description="Generate blog posts with AI and schedule them for publication."
      />
      <AutoBlogContainer />
    </div>
  );
}
