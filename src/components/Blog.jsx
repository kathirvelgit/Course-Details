import Header from "./Header";

import { useParams } from "react-router-dom";
import blogs from "./data/BlogsData";

const Blog = () => {

  const { id } = useParams();
  
  
  
  const blog = blogs.find((blog) => (blog.id === Number(id)));
  console.log(blog);
  


  return (
    <>
      <Header />
      <div className="blog-container">
        <h1>{ blog.title}</h1>
        <div className="blog-inner-container">
          <img src={blog.img} alt="" />
          <div className="blog-content">
            <p className="domain">{blog.domain}</p>
            <p className="date">June 02, 2024</p>
            <p className="description">{ blog.content}</p>
             <button className="btn">Read More</button>
          </div>
        </div>
      </div>
      
    </>
  )
};

export default Blog;
