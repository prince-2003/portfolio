import EditorialPortfolio from "@/components/editorial/EditorialPortfolio";
import userData from "@/config/userData";
import { getAllBlogs } from "@/lib/blogs";

export default function Page() {
  const blogs = userData.sections.writing.enabled
    ? getAllBlogs().map((blog) => ({
        slugPath: blog.slugPath,
        title: blog.frontmatter.title,
        description: blog.frontmatter.description,
        date: blog.frontmatter.date,
      }))
    : [];

  return <EditorialPortfolio userData={userData} blogs={blogs} />;
}
