import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState } from 'react'
import UserProfileModal from './UserProfileModal'
import { useTheme } from '../contexts/ThemeContext'

export default function Header() {
  const router = useRouter()
  const { theme, toggleTheme, isDark } = useTheme()
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState({
    name: 'João Silva',
    email: 'joao.silva@conexo.com',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_oU_sx7AfM3519oLswH2rntXzVuZ8_s5uaDwn8Fz6zWeKpiI1DnSrLm9eR_KTEb06WKoSUHKDGecEgVYxTI5UvLaoxAX0Zib9EVXUK3-wgbtd6bJOpKxylaFF7_ywJBl0rgr4s7vjiuxrnpbt-0XecsWV_PXdGdlOml5vWoKUWybNWuGHfH76l-pnuQJfP6BCqCHnecUgbCnFr-eyXx-VEmArQ_X85vQaOA9-dI4juI5sbA--U-cTgANqMtAD8cHJPf5uq4T9VA',
    role: 'Gerente de Projetos'
  })

  const handleProfileSave = (userData: typeof currentUser) => {
    setCurrentUser(userData)
    // Aqui você pode fazer uma chamada à API para salvar os dados
    console.log('Dados do usuário salvos:', userData)
  }

  return (
    <header className="bg-white dark:bg-dark-surface border-b dark:border-dark-border transition-colors">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-8">
          <Link href="/">
            <h1 className="text-xl font-bold text-gray-900 dark:text-dark-text cursor-pointer transition-colors">Dashboard Conexo</h1>
          </Link>
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              href="/" 
              className={`font-medium border-b-2 transition-colors ${
                router.pathname === '/' 
                  ? 'text-gray-900 dark:text-dark-text border-gray-900 dark:border-dark-text' 
                  : 'text-gray-600 dark:text-dark-muted hover:text-gray-900 dark:hover:text-dark-text border-transparent'
              }`}
            >
              Visão Geral
            </Link>
            <Link 
              href="/adm" 
              className={`font-medium border-b-2 transition-colors ${
                router.pathname === '/adm' 
                  ? 'text-gray-900 dark:text-dark-text border-gray-900 dark:border-dark-text' 
                  : 'text-gray-600 dark:text-dark-muted hover:text-gray-900 dark:hover:text-dark-text border-transparent'
              }`}
            >
              Administrativo
            </Link>
            <Link 
              href="/comercial" 
              className={`font-medium border-b-2 transition-colors ${
                router.pathname === '/comercial' || router.pathname.startsWith('/comercial/')
                  ? 'text-gray-900 dark:text-dark-text border-gray-900 dark:border-dark-text' 
                  : 'text-gray-600 dark:text-dark-muted hover:text-gray-900 dark:hover:text-dark-text border-transparent hover:border-gray-300 dark:hover:border-dark-muted'
              }`}
            >
              Comercial
            </Link>
            <Link 
              href="/leads" 
              className={`font-medium border-b-2 transition-colors ${
                router.pathname === '/leads' 
                  ? 'text-gray-900 dark:text-dark-text border-gray-900 dark:border-dark-text' 
                  : 'text-gray-600 dark:text-dark-muted hover:text-gray-900 dark:hover:text-dark-text border-transparent'
              }`}
            >
              Gestão de Espaços
            </Link>
            <Link 
              href="/marketing" 
              className={`font-medium border-b-2 transition-colors ${
                router.pathname === '/marketing' 
                  ? 'text-gray-900 dark:text-dark-text border-gray-900 dark:border-dark-text' 
                  : 'text-gray-600 dark:text-dark-muted hover:text-gray-900 dark:hover:text-dark-text border-transparent'
              }`}
            >
              Marketing
            </Link>
          </nav>
        </div>
        <div className="flex items-center space-x-4">
          {/* Filtro de mês/ano */}
          <div className="flex items-center">
            {router.pathname === '/' && (
              <div id="month-year-filter-container"></div>
            )}
          </div>
          
          {/* Theme Toggle Button */}
          <div className="relative group">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-dark-card hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              title={isDark ? 'Alternar para modo claro' : 'Alternar para modo escuro'}
            >
              <span className="material-icons text-gray-600 dark:text-dark-text">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 dark:bg-dark-surface text-white dark:text-dark-text text-xs rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-10">
              {isDark ? 'Alternar para modo claro' : 'Alternar para modo escuro'}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900 dark:border-t-dark-surface"></div>
            </div>
          </div>
          
          {/* User Profile Section */}
          <div className="flex items-center space-x-3">
            {/* User Info - Hidden on mobile, visible on tablet+ */}
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-gray-900 dark:text-dark-text leading-tight transition-colors">
                {currentUser.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-dark-muted leading-tight transition-colors">
                {currentUser.role}
              </p>
            </div>
            
            {/* Avatar Button */}
            <div className="relative group flex-shrink-0">
              <button 
                onClick={() => setIsProfileModalOpen(true)}
                className="relative group flex-shrink-0"
                title={`${currentUser.name} - Clique para editar perfil`}
              >
              {/* Avatar Container - Fixed circular container */}
              <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 dark:bg-dark-surface transition-all group-hover:ring-2 group-hover:ring-blue-500 group-hover:ring-offset-2 dark:group-hover:ring-offset-dark-surface group-hover:shadow-md">
                <img 
                  alt="User avatar" 
                  className="w-full h-full object-cover object-center transition-transform group-hover:scale-105" 
                  src={currentUser.avatar}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      parent.innerHTML = `
                        <div class="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                          ${currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                        </div>
                      `;
                    }
                  }}
                />
              </div>
              
              {/* Hover overlay */}
              <div className="absolute inset-0 rounded-full bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all pointer-events-none"></div>
              
                {/* Status indicator - online */}
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-dark-surface rounded-full shadow-sm"></div>
              </button>
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 dark:bg-dark-surface text-white dark:text-dark-text text-xs rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-10">
                {currentUser.name} - Clique para editar perfil
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900 dark:border-t-dark-surface"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Modal de Perfil */}
      <UserProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        currentUser={currentUser}
        onSave={handleProfileSave}
      />
    </header>
  )
}
