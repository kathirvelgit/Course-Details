import blogs from "./data/BlogsData";
import BlogCard from "./BlogCard";

const DataScience = () => {
  const filteredBlogs = blogs.filter((Blog) => Blog.domain === "Data Science");
  return (
    <div className="container">
      {filteredBlogs.map((blog) => (
        <BlogCard key={blog.id} blog = {blog}/>
      ))}
    </div>
  );
};

export default DataScience;
