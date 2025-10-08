export default function Post({ title = 'No Title', content = 'Empty content' }) {
    return (
      <div className="post-card">
        <h2>{title}</h2>
        <hr />
        <p>{content}</p>
      </div>
    );
  }
  