import blogs from "./data/BlogsData";
import BlogCard from "./BlogCard";

export const AI = () => {
  const filteredBlogs = blogs.filter((Blog) => Blog.domain === "AI");
  return (
    <div className="container">
      {filteredBlogs.map((blog) => (
        <BlogCard key={blog.id} blog = {blog}/>
      ))}
    </div>
  );
};

export default AI;
