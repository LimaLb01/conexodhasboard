export default function Footer() {
  return (
    <footer className="bg-white dark:bg-dark-surface border-t dark:border-dark-border mt-auto transition-colors">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <p className="text-sm text-gray-600 dark:text-dark-muted transition-colors">Mostrando 1-50 de 1.247 registros de atividades</p>
        <div className="flex items-center space-x-2">
          <button className="p-2 rounded hover:bg-gray-100 dark:hover:bg-dark-card disabled:opacity-50 text-gray-600 dark:text-dark-muted transition-colors" disabled>
            <span className="material-icons">chevron_left</span>
          </button>
          <button className="px-4 py-2 rounded bg-gray-200 dark:bg-dark-card text-gray-800 dark:text-dark-text font-medium transition-colors">1</button>
          <button className="px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-dark-card text-gray-700 dark:text-dark-muted transition-colors">2</button>
          <button className="px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-dark-card text-gray-700 dark:text-dark-muted transition-colors">3</button>
          <span className="text-gray-500 dark:text-dark-muted transition-colors">...</span>
          <button className="px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-dark-card text-gray-700 dark:text-dark-muted transition-colors">25</button>
          <button className="p-2 rounded hover:bg-gray-100 dark:hover:bg-dark-card text-gray-600 dark:text-dark-muted transition-colors">
            <span className="material-icons">chevron_right</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
