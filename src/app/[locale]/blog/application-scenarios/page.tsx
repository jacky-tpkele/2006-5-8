import { BlogCategoryPage, blogCategoryMetadata } from "@/components/BlogCategoryPage";
import type { BlogListingProps } from "@/lib/blog-listing";

const category = "application-scenarios";

export function generateMetadata(props: BlogListingProps) {
  return blogCategoryMetadata(props, category);
}

export default function ApplicationScenariosPage(props: BlogListingProps) {
  return <BlogCategoryPage {...props} category={category} />;
}
