import {Routes, Route, Link, Outlet, useParams} from 'react-router-dom';

const blogPosts = {
  "1": {
    title: "First Blog Post",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  "2": {
    title: "Second Blog Post",
    description: "Hello React Router 7.14.1",
  },
};

function Home() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Home View</h2>
      <p>Welcome to the React Router demo.</p>
    </div>
  );
}

function About() {
  return (
    <div style={{ padding: 20 }}>
      <h2>About View</h2>
      <p>This page explains the purpose of the app.</p>
    </div>
  );
}

function PostsLayout() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Blog</h2>
      <Outlet />
    </div>
  );
}

function PostList() {
  return (
    <ul>
      {Object.entries(blogPosts).map(([slug, post]) => (
        <li key={slug}>
          <Link to={slug}>
            <h3>{post.title}</h3>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Post() {
  const { slug } = useParams();
  const post = blogPosts[slug];

  if (!post) {
    return <p>Post not found.</p>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h3>{post.title}</h3>
      <p>{post.description}</p>
    </div>
  );
}

export default function App() {
  return (
    <div>
      <nav style={{ margin: 10}}>
        <Link to="/" style={{ margin: 5 }}>Home</Link>
        <Link to="/about" style={{ paddingRight: 10 }}>About</Link>
        <Link to="/posts" style={{ paddingRight: 10 }}>Blog</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/posts" element={<PostsLayout />}>
          <Route index element={<PostList />} />
          <Route path=":slug" element={<Post />} />
        </Route>
      </Routes>
    </div>
  );
}