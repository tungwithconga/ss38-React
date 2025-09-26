import { Pencil, Trash2 } from "lucide-react";

interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  category: string;
}

interface Props {
  book: Book;
  onDelete: () => void;
  onEdit: () => void;
}

export default function BookCard({ book, onDelete, onEdit }: Props) {
  return (
    <div className="border rounded p-4 shadow flex justify-between items-start">
      <div>
        <h3 className="font-bold text-lg">{book.title}</h3>
        <p className="text-gray-600">
          {book.author} • {book.year} • {book.category}
        </p>
      </div>
      <div className="flex gap-2">
        <button onClick={onEdit} className="text-gray-500 hover:text-blue-500">
          <Pencil size={18} />
        </button>
        <button onClick={onDelete} className="text-gray-500 hover:text-red-500">
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
