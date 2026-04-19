import { BlogPostPage } from "../../components/BlogPostPage";
import { requireBlogPost } from "../../lib/blog";
import { buildMetadata } from "../../lib/site";

const post = requireBlogPost("ne-siklikla-hali-yikanmali");

export const metadata = buildMetadata({
  title: post.metaTitle,
  description: post.metaDescription,
  path: "/blog/ne-siklikla-hali-yikanmali",
});

export default function NeSikliklaHaliYikanmaliPage() {
  return <BlogPostPage post={post} />;
}
