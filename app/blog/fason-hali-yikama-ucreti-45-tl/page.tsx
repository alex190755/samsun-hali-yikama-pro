import { BlogPostPage } from "../../components/BlogPostPage";
import { requireBlogPost } from "../../lib/blog";
import { buildMetadata } from "../../lib/site";

const post = requireBlogPost("fason-hali-yikama-ucreti-45-tl");

export const metadata = buildMetadata({
  title: post.metaTitle,
  description: post.metaDescription,
  path: "/blog/fason-hali-yikama-ucreti-45-tl",
});

export default function FasonHaliYikamaUcreti45TlPage() {
  return <BlogPostPage post={post} />;
}
