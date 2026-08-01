import blogs from "./data/BlogsData";
import BlogCard from "./BlogCard";

const CyberSecurity = () => {
  const filteredBlogs = blogs.filter((Blog) => Blog.domain === "Cyber Security");
  return(
    <div className="container">
      {filteredBlogs.map((blog) => (
        <BlogCard key={blog.id} blog = {blog}/>
      ))}
    </div>
  );
};

export default CyberSecurity;
