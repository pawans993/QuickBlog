import React, { useEffect, useState } from "react";
import { blog_data } from "../../assets/assets";
import BlogTableItem from "./BlogTableItem";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const ListBlog = () => {
  const [blogs, setBlogs] = useState([]);

  const {axios}=useAppContext();

  const fetchBlogs = async () => {

    try {
      const {data}=await axios.get('/api/admin/blogs');
      if(data.success){
        setBlogs(data.blogs);
        toast.success('Blog fetch successfully');
      }
      else{
        toast.error(data.message);
      }
      
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
      <div className="flex-1 pt-5 px-5 sm:pt-12 sm:pl-16 bg-blue-50/50">
        <h1>All blogs</h1>

        <div className="relative mt-4 h-4/5 max-w-4xl overflow-x-auto shadow rounded-b-lg scrollbar-hide bg-white">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-300 bg-gray-100">
                <th className="px-2 py-3 text-left"># & Title</th>
                <th className="px-2 py-3 text-left max-sm:hidden">Date</th>
                <th className="px-2 py-3 text-left max-sm:hidden">Status</th>
                <th className="px-2 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {blogs.map((blog, index) => (
                <BlogTableItem
                  key={blog._id}
                  blog={blog}
                  fetchBlogs={fetchBlogs}
                  index={index + 1}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

  );
};

export default ListBlog;
