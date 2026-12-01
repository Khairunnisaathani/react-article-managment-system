import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams
} from "react-router-dom";
import "./index.css";

const API_URL = "http://localhost:5000/api/posts";

const emptyPost = {
  title: "",
  category: "",
  author: "",
  date: new Date().toISOString().split("T")[0],
  image: "",
  description: "",
  content: ""
};

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        BlogSpace<span>.</span>
      </Link>
      <nav>
        <Link to="/">Home</Link>
        <a href="/#about">About</a>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer id="about">
      <h3>BlogSpace.</h3>
      <p>Ideas, stories and knowledge in one place.</p>
      <p>© 2026 BlogSpace. All rights reserved.</p>
    </footer>
  );
}

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyPost);
  const [saving, setSaving] = useState(false);

  // READ: Fetch posts from MongoDB API
  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to fetch articles");
      }

      const data = await response.json();
      setBlogs(data);
    } catch (err) {
      setError(
        "Unable to connect to backend. Please check your server."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Handle form inputs
  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  // Open create form
  const openCreateForm = () => {
    setEditingId(null);
    setFormData(emptyPost);
    setShowForm(true);
  };

  // Open edit form
  const handleEdit = (blog) => {
    setEditingId(blog._id);

    setFormData({
      title: blog.title || "",
      category: blog.category || "",
      author: blog.author || "",
      date: blog.date || "",
      image: blog.image || "",
      description: blog.description || "",
      content: blog.content || ""
    });

    setShowForm(true);
    window.scrollTo({ top: 400, behavior: "smooth" });
  };

  // CREATE and UPDATE
  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);

      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save article");
      }

      alert(
        editingId
          ? "Article updated successfully!"
          : "Article created successfully!"
      );

      setShowForm(false);
      setEditingId(null);
      setFormData(emptyPost);

      await fetchBlogs();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this article?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete article");
      }

      setBlogs((previousBlogs) =>
        previousBlogs.filter((blog) => blog._id !== id)
      );

      alert("Article deleted successfully!");
    } catch (err) {
      alert(err.message);
    }
  };

  // Search and category filtering
  const categories = [
    "All",
    ...new Set(blogs.map((blog) => blog.category).filter(Boolean))
  ];

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      (blog.title || "").toLowerCase().includes(search.toLowerCase()) ||
      (blog.description || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || blog.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <section className="hero">
        <p className="eyebrow">WELCOME TO BLOGSPACE</p>
        <h1>
          Ideas worth <span>sharing.</span>
        </h1>
        <p>
          Discover stories, learn something new and explore technology.
        </p>
        <a href="#blogs" className="hero-button">
          Explore Articles
        </a>
      </section>

      <main className="container" id="blogs">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR LATEST STORIES</p>
            <h2>Explore Articles</h2>
          </div>

          <span>{blogs.length} Articles</span>
        </div>

        {/* Create Article Button */}
        <button
          onClick={openCreateForm}
          style={buttonStyle}
        >
          + Create New Article
        </button>

        {/* Create and Edit Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            style={formStyle}
          >
            <h2>
              {editingId ? "Edit Article" : "Create New Article"}
            </h2>

            <input
              name="title"
              placeholder="Article Title"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <input
              name="category"
              placeholder="Category"
              value={formData.category}
              onChange={handleChange}
              required
            />

            <input
              name="author"
              placeholder="Author Name"
              value={formData.author}
              onChange={handleChange}
              required
            />

            <input
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
            />

            <input
              name="image"
              placeholder="Image URL"
              value={formData.image}
              onChange={handleChange}
            />

            <textarea
              name="description"
              placeholder="Short Description"
              value={formData.description}
              onChange={handleChange}
              required
            />

            <textarea
              name="content"
              placeholder="Full Article Content"
              value={formData.content}
              onChange={handleChange}
              required
              rows="6"
            />

            <button type="submit" disabled={saving} style={buttonStyle}>
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Article"
                  : "Publish Article"}
            </button>

            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
              }}
              style={cancelStyle}
            >
              Cancel
            </button>
          </form>
        )}

        {/* Search */}
        <input
          className="search-input"
          type="search"
          placeholder="Search articles..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        {/* Categories */}
        <div className="categories">
          {categories.map((item) => (
            <button
              key={item}
              className={
                category === item
                  ? "category active"
                  : "category"
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {loading && (
          <p className="message">Loading articles...</p>
        )}

        {error && (
          <p className="error">{error}</p>
        )}

        {/* Display Articles */}
        {!loading && !error && (
          <div className="blog-grid">
            {filteredBlogs.map((blog) => (
              <article className="blog-card" key={blog._id}>
                <Link to={`/blog/${blog._id}`}>
                  {blog.image && (
                    <img
                      src={blog.image}
                      alt={blog.title}
                    />
                  )}
                </Link>

                <div className="card-content">
                  <span className="tag">
                    {blog.category}
                  </span>

                  <h3>
                    <Link to={`/blog/${blog._id}`}>
                      {blog.title}
                    </Link>
                  </h3>

                  <p>{blog.description}</p>

                  <div className="card-bottom">
                    <span>{blog.author}</span>

                    <Link
                      to={`/blog/${blog._id}`}
                      className="read-more"
                    >
                      Read More →
                    </Link>
                  </div>

                  {/* Edit and Delete Buttons */}
                  <div style={{ marginTop: "15px" }}>
                    <button
                      onClick={() => handleEdit(blog)}
                      style={editStyle}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(blog._id)}
                      style={deleteStyle}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {!loading &&
          !error &&
          filteredBlogs.length === 0 && (
            <p className="message">
              No articles found.
            </p>
          )}
      </main>
    </>
  );
}

// Single Article Details
function BlogDetails() {
  const { id } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
          throw new Error("Article not found");
        }

        const data = await response.json();
        setBlog(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) {
    return <p className="message">Loading article...</p>;
  }

  if (error || !blog) {
    return (
      <main className="container not-found">
        <h2>Article Not Found</h2>
        <Link to="/" className="back-button">
          Back to Home
        </Link>
      </main>
    );
  }

  return (
    <main className="article-container">
      <Link to="/" className="back-link">
        ← Back to Articles
      </Link>

      <span className="tag">{blog.category}</span>

      <h1>{blog.title}</h1>

      <p className="article-meta">
        By {blog.author} · {blog.date}
      </p>

      {blog.image && (
        <img
          className="article-image"
          src={blog.image}
          alt={blog.title}
        />
      )}

      <p className="article-description">
        {blog.description}
      </p>

      <div className="article-content">
        {blog.content}
      </div>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/blog/:id"
          element={<BlogDetails />}
        />

        <Route
          path="*"
          element={
            <main className="container not-found">
              <h2>Page Not Found</h2>
              <Link to="/">Go Home</Link>
            </main>
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

// Button styles
const buttonStyle = {
  padding: "12px 20px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  margin: "10px 5px"
};

const editStyle = {
  ...buttonStyle,
  background: "#16a34a"
};

const deleteStyle = {
  ...buttonStyle,
  background: "#dc2626"
};

const cancelStyle = {
  ...buttonStyle,
  background: "#64748b"
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  padding: "20px",
  margin: "20px 0",
  border: "1px solid #ddd",
  borderRadius: "10px"
};

export default App;
