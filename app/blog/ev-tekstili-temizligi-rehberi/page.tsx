import { BlogPostPage } from "../../components/BlogPostPage";
import { requireBlogPost } from "../../lib/blog";
import { buildMetadata } from "../../lib/site";

const post = requireBlogPost("ev-tekstili-temizligi-rehberi");

export const metadata = buildMetadata({
  title: post.metaTitle,
  description: post.metaDescription,
  path: "/blog/ev-tekstili-temizligi-rehberi",
});

export default function EvTekstiliTemizligiRehberiPage() {
  return <BlogPostPage post={post} />;
}
