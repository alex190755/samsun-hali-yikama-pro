import { BlogPostPage } from "../../components/BlogPostPage";
import { requireBlogPost } from "../../lib/blog";
import { buildMetadata } from "../../lib/site";

const post = requireBlogPost("hali-cinsleri-ve-nasil-temizlenmeli");

export const metadata = buildMetadata({
  title: post.metaTitle,
  description: post.metaDescription,
  path: "/blog/hali-cinsleri-ve-nasil-temizlenmeli",
});

export default function HaliCinsleriVeNasilTemizlenmeliPage() {
  return <BlogPostPage post={post} />;
}
