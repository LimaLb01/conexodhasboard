import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState } from 'react'
import UserProfileModal from './UserProfileModal'

export default function Header() {
  const router = useRouter()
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
    <header className="bg-white border-b">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-8">
          <Link href="/">
            <h1 className="text-xl font-bold text-gray-900 cursor-pointer">Dashboard Conexo</h1>
          </Link>
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              href="/" 
              className={`font-medium border-b-2 ${
                router.pathname === '/' 
                  ? 'text-gray-900 border-gray-900' 
                  : 'text-gray-600 hover:text-gray-900 border-transparent'
              }`}
            >
              Visão Geral
            </Link>
            <Link 
              href="/adm" 
              className={`font-medium border-b-2 ${
                router.pathname === '/adm' 
                  ? 'text-gray-900 border-gray-900' 
                  : 'text-gray-600 hover:text-gray-900 border-transparent'
              }`}
            >
              Administrativo
            </Link>
            <Link 
              href="/comercial" 
              className={`font-medium border-b-2 transition-colors ${
                router.pathname === '/comercial' || router.pathname.startsWith('/comercial/')
                  ? 'text-gray-900 border-gray-900' 
                  : 'text-gray-600 hover:text-gray-900 border-transparent hover:border-gray-300'
              }`}
            >
              Comercial
            </Link>
            <Link 
              href="/leads" 
              className={`font-medium border-b-2 ${
                router.pathname === '/leads' 
                  ? 'text-gray-900 border-gray-900' 
                  : 'text-gray-600 hover:text-gray-900 border-transparent'
              }`}
            >
              Gestão de Espaços
            </Link>
            <Link 
              href="/marketing" 
              className={`font-medium border-b-2 ${
                router.pathname === '/marketing' 
                  ? 'text-gray-900 border-gray-900' 
                  : 'text-gray-600 hover:text-gray-900 border-transparent'
              }`}
            >
              Marketing
            </Link>
          </nav>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-500">
            {new Date().toLocaleDateString('pt-BR')}
          </span>
          
          {/* User Profile Section */}
          <div className="flex items-center space-x-3">
            {/* User Info - Hidden on mobile, visible on tablet+ */}
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-gray-900 leading-tight">
                {currentUser.name}
              </p>
              <p className="text-xs text-gray-500 leading-tight">
                {currentUser.role}
              </p>
            </div>
            
            {/* Avatar Button */}
            <button 
              onClick={() => setIsProfileModalOpen(true)}
              className="relative group flex-shrink-0"
              title={`${currentUser.name} - Clique para editar perfil`}
            >
              {/* Avatar Container - Fixed circular container */}
              <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 transition-all group-hover:ring-2 group-hover:ring-blue-500 group-hover:ring-offset-2 group-hover:shadow-md">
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
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full shadow-sm"></div>
            </button>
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
