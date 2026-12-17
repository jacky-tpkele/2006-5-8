import { BlogCategoryPage, blogCategoryMetadata } from "@/components/BlogCategoryPage";
import type { BlogListingProps } from "@/lib/blog-listing";

const category = "selection-guides";

export function generateMetadata(props: BlogListingProps) {
  return blogCategoryMetadata(props, category);
}

export default function SelectionGuidesPage(props: BlogListingProps) {
  return <BlogCategoryPage {...props} category={category} />;
}
