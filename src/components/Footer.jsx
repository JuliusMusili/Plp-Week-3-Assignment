
export default function Footer() {
  return (
    <footer className="text-center p-4 bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-300 mt-8">
      <p>© {new Date().getFullYear()} My React App. All rights reserved.</p>
    </footer>
  );
}
