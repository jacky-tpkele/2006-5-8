import { BlogCategoryPage, blogCategoryMetadata } from "@/components/BlogCategoryPage";
import type { BlogListingProps } from "@/lib/blog-listing";

const category = "product-knowledge";

export function generateMetadata(props: BlogListingProps) {
  return blogCategoryMetadata(props, category);
}

export default function ProductKnowledgePage(props: BlogListingProps) {
  return <BlogCategoryPage {...props} category={category} />;
}
