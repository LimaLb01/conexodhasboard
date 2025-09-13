export default function Footer() {
  return (
    <footer className="bg-white border-t mt-auto">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <p className="text-sm text-gray-600">Mostrando 1-50 de 1.247 registros de atividades</p>
        <div className="flex items-center space-x-2">
          <button className="p-2 rounded hover:bg-gray-100 disabled:opacity-50" disabled>
            <span className="material-icons">chevron_left</span>
          </button>
          <button className="px-4 py-2 rounded bg-gray-200 text-gray-800 font-medium">1</button>
          <button className="px-4 py-2 rounded hover:bg-gray-100">2</button>
          <button className="px-4 py-2 rounded hover:bg-gray-100">3</button>
          <span className="text-gray-500">...</span>
          <button className="px-4 py-2 rounded hover:bg-gray-100">25</button>
          <button className="p-2 rounded hover:bg-gray-100">
            <span className="material-icons">chevron_right</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
