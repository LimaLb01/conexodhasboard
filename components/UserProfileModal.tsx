import { useState, useRef } from 'react'

interface UserProfileModalProps {
  isOpen: boolean
  onClose: () => void
  currentUser: {
    name: string
    email: string
    avatar: string
    role: string
  }
  onSave: (userData: { name: string; email: string; avatar: string; role: string }) => void
}

const predefinedAvatars = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD_oU_sx7AfM3519oLswH2rntXzVuZ8_s5uaDwn8Fz6zWeKpiI1DnSrLm9eR_KTEb06WKoSUHKDGecEgVYxTI5UvLaoxAX0Zib9EVXUK3-wgbtd6bJOpKxylaFF7_ywJBl0rgr4s7vjiuxrnpbt-0XecsWV_PXdGdlOml5vWoKUWybNWuGHfH76l-pnuQJfP6BCqCHnecUgbCnFr-eyXx-VEmArQ_X85vQaOA9-dI4juI5sbA--U-cTgANqMtAD8cHJPf5uq4T9VA',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDyC7reL0SGYvmrSrG4WCCDHfCCLtkRcqyR8VXHJF-VA7igR9_YD-guhwS-vPyzq17BaBm3cr07TYQ2XsETVlKEWS0Yr8Idx8dE_T1z_GW60mI67vX-5gI9S0DdbKs5kYiPdvqAjAN7q2reRWYFUXOZz_PbRML8ecROwWFLHmYvTqL-4uYJidjIbTpeaBAYsw-VnBQaU9NUUuWBMaQmGhn12qAlu0Iyy59oDCaZmg7v1_7iR72HxNgK2zEe3Uttcwo5ppboNWzsyA',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCCa4S3QOxWoK5ZMwPCyp4quCMGH9vJejJ0Xwe_bMM-BMeyO7lgWzAdohEr2gKUTKdL2yJvZ2eq4qiTgoGm_QklLJ4Mr4UEGy_ZRbkhOamCbb3mEKXuACx9vM6X0wV59MNE-qc8pLUZ0JCGteuhH3m8H1Dm1wgAWLFcgwOnM1XmNjHJNLHqgSNF9xEbM13thKf4JDsTdreamnWS500CYxh9kKRg4cQmqDfDE5ryBTYfnENKX-xqcUcdhF_0sofyNY7ySEUjJrSNxg',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD8Gxi3C1SJjI6RaIuVrl6DSP7gmST3YE_uZW9zgB5Jg0ZE0SdUgX1X32slOPgYAcGrn5lrxemOWKdphlaGwQjYLhrkEXlQrkz0orzyrwF0jFYQFkIMZrdg8WQTgo95Ry79FEEO1b0aMu3vw_8sdoocZ4dKz9icJSqJMnuJwQRlPbklJtk3UMs327fsitxfmdv2Nqv7zfNB3FsjpwyMn48YEy1zlgYih35kqli8MDKObzzbmWA2s-qCl3HFGySCoMUoZhGx-kafhw',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA1rz_7E5-d8E5XgdGkPz7pMZfse0XCRimALlt3THq92U6jZZq3IoNxam1OkwEFU9VUGvoKSSsMihcdBj7_iP_x0538Z99KHHr1H89VWPZJiC-2MGQJ-Y-4-StwcGxkZeA0N0WINuMS3UZw8fzzWpXnY_uRRy_IEGnuGc9XcmYPhs7P1NAyK_OSHWumori_ZAwCG6E2W7gX9q7ghFZxM13rFBya3Rqws-xgjPnWAEyaKLxKAmlWiowy5dC-lUFLs_r6IEb8_uoDuw',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAFkcUFp5KhmNR4Go5PuF62NwYsenId59ch5gAz_wsku9wjbayTfvHADOJAW3_Cf0Th_BeeICbwRFzV896svkQ3jAtcxZETqmmyMLzJniB8GyLpCLtf7qn8TMPqTqUg5w0iIAbqgT4IrqpBqLoZ0YfLEpMOowO1Ds49RfjOXbigCWKl33n41zLTqDL32LbV2gCStLtjzmi_1wkM-BEJ3c5kJu81QAo2W0DkceB5zRB9G5PZa1ZyhtMRGl9PFRTGfhYvcU5Jqi3CTA'
]

export default function UserProfileModal({ isOpen, onClose, currentUser, onSave }: UserProfileModalProps) {
  const [formData, setFormData] = useState(currentUser)
  const [selectedAvatar, setSelectedAvatar] = useState(currentUser.avatar)
  const [customImage, setCustomImage] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'predefined' | 'upload'>('predefined')
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const fileInputRef = useRef<HTMLInputElement>(null)

  if (!isOpen) return null

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Nome deve ter pelo menos 2 caracteres'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email é obrigatório'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email inválido'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = () => {
    if (validateForm()) {
      const finalAvatar = customImage || selectedAvatar
      onSave({
        ...formData,
        avatar: finalAvatar
      })
      onClose()
    }
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setCustomImage(e.target?.result as string)
        setSelectedAvatar('')
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAvatarSelect = (avatar: string) => {
    setSelectedAvatar(avatar)
    setCustomImage(null)
  }

  const getCurrentAvatar = () => {
    return customImage || selectedAvatar || currentUser.avatar
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop com blur */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-md transform overflow-hidden rounded-2xl bg-white dark:bg-dark-card shadow-2xl transition-all border dark:border-dark-border">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Perfil do Usuário</h3>
              <button
                onClick={onClose}
                className="rounded-full p-1 text-white hover:bg-white hover:bg-opacity-20 dark:hover:bg-dark-surface dark:hover:bg-opacity-50 transition-colors"
              >
                <span className="material-icons">close</span>
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 space-y-6 bg-white dark:bg-dark-card transition-colors">
            {/* Avatar Section */}
            <div className="text-center">
              <div className="relative inline-block">
                {/* Avatar Container - Fixed circular container */}
                <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200 dark:bg-dark-surface border-4 border-gray-200 dark:border-dark-border shadow-lg">
                  <img
                    src={getCurrentAvatar()}
                    alt="Avatar"
                    className="w-full h-full object-cover object-center transition-transform hover:scale-105"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `
                          <div class="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                            ${formData.name.split(' ').map((n: string) => n[0]).join('').toUpperCase()}
                          </div>
                        `;
                      }
                    }}
                  />
                </div>
                <div className="absolute inset-0 rounded-full bg-black bg-opacity-0 hover:bg-opacity-20 transition-all cursor-pointer flex items-center justify-center">
                  <span className="material-icons text-white opacity-0 hover:opacity-100">edit</span>
                </div>
              </div>
              <p className="mt-2 text-sm text-gray-600 dark:text-dark-muted transition-colors">Clique para alterar sua foto</p>
            </div>

            {/* Avatar Tabs */}
            <div className="flex border-b border-gray-200 dark:border-dark-border">
              <button
                onClick={() => setActiveTab('predefined')}
                className={`flex-1 py-2 px-4 text-sm font-medium transition-colors ${
                  activeTab === 'predefined'
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-500 dark:text-dark-muted hover:text-gray-700 dark:hover:text-dark-text'
                }`}
              >
                Avatars
              </button>
              <button
                onClick={() => setActiveTab('upload')}
                className={`flex-1 py-2 px-4 text-sm font-medium transition-colors ${
                  activeTab === 'upload'
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-500 dark:text-dark-muted hover:text-gray-700 dark:hover:text-dark-text'
                }`}
              >
                Upload
              </button>
            </div>

            {/* Avatar Content */}
            {activeTab === 'predefined' && (
              <div className="grid grid-cols-3 gap-3">
                {predefinedAvatars.map((avatar, index) => (
                  <button
                    key={index}
                    onClick={() => handleAvatarSelect(avatar)}
                    className={`relative w-16 h-16 rounded-full overflow-hidden border-2 hover:border-blue-500 transition-all ${
                      selectedAvatar === avatar ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200 dark:border-dark-border'
                    }`}
                  >
                    <img src={avatar} alt={`Avatar ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {activeTab === 'upload' && (
              <div className="text-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full p-4 border-2 border-dashed border-gray-300 dark:border-dark-border rounded-lg hover:border-blue-500 transition-colors"
                >
                  <span className="material-icons text-gray-400 dark:text-dark-muted text-4xl">cloud_upload</span>
                <p className="mt-2 text-sm text-gray-600 dark:text-dark-muted">Clique para selecionar uma imagem</p>
                <p className="text-xs text-gray-400 dark:text-dark-muted">PNG, JPG até 5MB</p>
                </button>
              </div>
            )}

            {/* Form Fields */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
                  Nome completo
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      errors.name ? 'border-red-500' : 'border-gray-300 dark:border-dark-border'
                    }`}
                  placeholder="Digite seu nome completo"
                />
                {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name}</p>}
              </div>

              <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
                    E-mail
                  </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      errors.email ? 'border-red-500' : 'border-gray-300 dark:border-dark-border'
                    }`}
                  placeholder="seu@email.com"
                />
                {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email}</p>}
              </div>

              <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">
                    Cargo
                  </label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Seu cargo na empresa"
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 dark:bg-dark-surface px-6 py-4 flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-dark-text bg-white dark:bg-dark-card border border-gray-300 dark:border-dark-border rounded-lg hover:bg-gray-50 dark:hover:bg-dark-surface transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 transition-colors"
            >
              Salvar alterações
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
