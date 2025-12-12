import { DashboardPosts } from '@/components/dashboard/dashboard-posts';
import { PageHeader } from '@/components/shared/page-header';
import { placeholderPosts } from '@/lib/placeholder-data';
import type { Post } from '@/lib/types';

async function getPosts(): Promise<Post[]> {
  // In a real app, this would be a database call.
  return new Promise(resolve => setTimeout(() => resolve(placeholderPosts), 500));
}

export default async function DashboardPage() {
  const posts = await getPosts();
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="An overview of your recent activity and posts."
      />
      <DashboardPosts initialPosts={posts} />
    </div>
  );
}
