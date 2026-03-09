import { useMemo, useState } from 'react';
import ToolCard from './components/ToolCard';
import { aiTools, categories } from './data/tools';

function App() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('الكل');

  const filteredTools = useMemo(() => {
    return aiTools.filter((tool) => {
      const matchCategory = selectedCategory === 'الكل' || tool.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.tasks.join(' ').toLowerCase().includes(q) ||
        tool.whatItDoes.toLowerCase().includes(q);

      return matchCategory && matchQuery;
    });
  }, [query, selectedCategory]);

  return (
    <main className="page">
      <header className="hero">
        <p className="badge">نسخة جاهزة للعرض</p>
        <h1>منصة أدوات الذكاء الاصطناعي</h1>
        <p>
          هذه صفحة كاملة تعرض أدوات الذكاء الاصطناعي بشكل منظم: اسم الأداة، مهامها، ماذا تفعل، ولماذا
          تستخدم. تقدر تعتبرها أساس جاهز قبل ربط البيانات بقاعدة البيانات.
        </p>

        <div className="stats">
          <div>
            <strong>{aiTools.length}</strong>
            <span>أداة مضافة</span>
          </div>
          <div>
            <strong>{categories.length - 1}</strong>
            <span>تصنيف</span>
          </div>
          <div>
            <strong>{filteredTools.length}</strong>
            <span>نتيجة حالية</span>
          </div>
        </div>
      </header>

      <section className="controls" aria-label="أدوات البحث والتصفية">
        <label>
          بحث عن أداة أو مهمة
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="مثال: برمجة، صور، فيديو..."
          />
        </label>

        <label>
          تصفية حسب التصنيف
          <select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)}>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
      </section>

      <section className="grid" aria-label="قائمة الأدوات">
        {filteredTools.length > 0 ? (
          filteredTools.map((tool) => <ToolCard key={tool.id} tool={tool} />)
        ) : (
          <p className="emptyState">لا يوجد نتائج مطابقة. جرب كلمة بحث ثانية أو غيّر التصنيف.</p>
        )}
      </section>
    </main>
  );
}

export default App;
