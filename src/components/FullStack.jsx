import blogs from "./data/BlogsData";
import BlogCard from './BlogCard'

const FullStack = () => {

  const filteredBlogs = blogs.filter((Blog) => (Blog.domain === "Full Stack Development"))
  
  return (
    <div className='container'>
      {
        filteredBlogs.map((blog) => (
          <BlogCard key={blog.id} blog = {blog}/>
        ))
      }
    </div>
  )
};

export default FullStack;
