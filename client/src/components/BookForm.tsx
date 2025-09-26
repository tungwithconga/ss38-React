import { useState } from "react";

interface Props {
  onSubmit: (book: {
    title: string;
    author: string;
    year: number;
    category: string;
  }) => Promise<void> | void;
  onCancel?: () => void;
  initialData?: {
    title: string;
    author: string;
    year: number;
    category: string;
  };
}

export default function BookForm({ onSubmit, onCancel, initialData }: Props) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [author, setAuthor] = useState(initialData?.author || "");
  const [year, setYear] = useState<number>(initialData?.year || 2025);
  const [category, setCategory] = useState(initialData?.category || "Science");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit({ title, author, year, category });
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title *"
        className="border p-2 rounded"
        required
      />
      <input
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Author *"
        className="border p-2 rounded"
        required
      />
      <input
        type="number"
        value={year}
        onChange={(e) => setYear(Number(e.target.value))}
        placeholder="Year"
        className="border p-2 rounded"
        required
      />
      <input
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="Category"
        className="border p-2 rounded"
      />

      <div className="flex justify-end gap-3 mt-4">
        <button
          type="button"
          onClick={onCancel}
          className="text-blue-500 font-semibold"
        >
          CANCEL
        </button>
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {loading ? "Saving..." : "ADD"}
        </button>
      </div>
    </form>
  );
}
