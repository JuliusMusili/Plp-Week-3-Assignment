

export default function Card({ title, children }) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-6 my-4">
      {title && <h2 className="text-2xl font-bold mb-3">{title}</h2>}
      {children}
    </div>
  );
}

