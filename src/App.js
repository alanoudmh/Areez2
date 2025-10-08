import Header from './header.js';
import Post from './Post.js';
import './App.css';
import SideMenue from './SideMenue.js';

const showCategories = true;

function App() {
  const posts = [
    { id: 1, title: "Our Services", content: "Gap analysis in resource management systems" },
    { id: 2, title: "Our Products", content: "Makeen" },
    { id: 3, title: "Our Customers", content: "أرض القصيم" }
  ];

  return (
    <div className="App">
      <Header />
      <div className="main-container">
        <div className="posts-container">
          {posts.map((post) => (
            <Post key={post.id} title={post.title} content={post.content} />
          ))}
        </div>

        {showCategories && (
          <div className="side-container">
            <SideMenue />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
