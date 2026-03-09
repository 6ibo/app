function ToolCard({ tool }) {
  return (
    <article className="card">
      <div className="cardTop">
        <h3>{tool.name}</h3>
        <span className="pricing">{tool.pricing}</span>
      </div>

      <p className="category">{tool.category}</p>
      <p className="meta">المستوى المناسب: {tool.level}</p>

      <h4>المهام الأساسية</h4>
      <ul>
        {tool.tasks.map((task) => (
          <li key={task}>{task}</li>
        ))}
      </ul>

      <h4>ماذا تفعل؟</h4>
      <p>{tool.whatItDoes}</p>

      <h4>ليش تستخدمها؟</h4>
      <p>{tool.whyItMatters}</p>

      <a href={tool.officialUrl} target="_blank" rel="noreferrer" className="visitLink">
        زيارة الموقع الرسمي
      </a>
    </article>
  );
}

export default ToolCard;
