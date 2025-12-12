import { PageHeader } from "@/components/shared/page-header";
import { PostsTable } from "@/components/posts/posts-table";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { placeholderPosts } from "@/lib/placeholder-data";
import type { Post } from "@/lib/types";

async function getPosts(): Promise<Post[]> {
  return new Promise(resolve => setTimeout(() => resolve(placeholderPosts), 300));
}

export default async function PostsPage() {
  const posts = await getPosts();
  
  return (
    <div className="space-y-6">
      <PageHeader
        title="Posts"
        description="Manage your blog posts. Create, edit, and delete articles."
      >
        <Button asChild>
          <Link href="/posts/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Post
          </Link>
        </Button>
      </PageHeader>
      <PostsTable posts={posts} />
    </div>
  );
}
