import React, { useMemo, useState } from 'react';
import { HelpCircle, Search, ThumbsUp } from 'lucide-react';
import { getSeedQuestionsForProduct } from '../data/questions';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../context/ToastContext';

const ProductQA = ({ productId }) => {
  const { showToast } = useToast();
  const [customQuestions, setCustomQuestions] = useLocalStorage(
    'product_questions',
    {}
  );
  const [filter, setFilter] = useState('');
  const [newQuestion, setNewQuestion] = useState('');
  const [votes, setVotes] = useState({});

  const allQuestions = useMemo(() => {
    const seed = getSeedQuestionsForProduct(productId);
    const custom = customQuestions[productId] || [];
    return [...custom, ...seed];
  }, [productId, customQuestions]);

  const visible = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return allQuestions;
    return allQuestions.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q)
    );
  }, [allQuestions, filter]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    const entry = {
      id: `q-custom-${Date.now()}`,
      question: newQuestion.trim(),
      answer: 'Thanks for asking! Our community or seller will respond shortly.',
      author: 'You',
      helpful: 0,
    };
    setCustomQuestions((prev) => ({
      ...prev,
      [productId]: [entry, ...(prev[productId] || [])],
    }));
    setNewQuestion('');
    showToast('Your question has been posted!', 'success');
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 mt-10 border-t border-gray-200 pt-8 space-y-4">
      <h2 className="flex items-center gap-2 text-xl font-bold text-[#0f1111]">
        <HelpCircle className="w-5 h-5 text-[#007185]" />
        Customer Questions &amp; Answers
      </h2>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Have a question? Search answers..."
          className="w-full rounded-md border border-gray-300 bg-white pl-9 pr-3 py-2 text-xs focus:border-[#007185] focus:outline-none"
        />
      </div>

      <div className="divide-y divide-gray-200">
        {visible.map((item) => (
          <div key={item.id} className="py-3 space-y-1 text-xs">
            <p className="font-bold text-[#0f1111]">Q: {item.question}</p>
            <p className="text-gray-700">A: {item.answer}</p>
            <div className="flex items-center gap-3 pt-1 text-gray-500">
              <span>By {item.author}</span>
              <button
                type="button"
                onClick={() =>
                  setVotes((prev) => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }))
                }
                className="inline-flex items-center gap-1 hover:text-[#007185] cursor-pointer"
              >
                <ThumbsUp className="w-3 h-3" />
                Helpful ({item.helpful + (votes[item.id] || 0)})
              </button>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-xl pt-2">
        <input
          type="text"
          value={newQuestion}
          onChange={(e) => setNewQuestion(e.target.value)}
          placeholder="Ask a question about this product..."
          className="flex-1 rounded-md border border-gray-300 bg-white px-3 py-2 text-xs focus:border-[#007185] focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-5 py-2 text-xs font-medium text-[#0f1111] cursor-pointer"
        >
          Post Question
        </button>
      </form>
    </section>
  );
};

export default ProductQA;
