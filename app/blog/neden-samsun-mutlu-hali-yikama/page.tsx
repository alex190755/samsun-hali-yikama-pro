import { BlogPostPage } from "../../components/BlogPostPage";
import { requireBlogPost } from "../../lib/blog";
import { buildMetadata } from "../../lib/site";

const post = requireBlogPost("neden-samsun-mutlu-hali-yikama");

export const metadata = buildMetadata({
  title: post.metaTitle,
  description: post.metaDescription,
  path: "/blog/neden-samsun-mutlu-hali-yikama",
});

export default function NedenSamsunMutluHaliYikamaPage() {
  return <BlogPostPage post={post} />;
}
