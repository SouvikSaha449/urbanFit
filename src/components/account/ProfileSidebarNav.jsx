import { memo } from 'react'

/**
 * ProfileSidebarNav — Account Navigation Menu Component
 */
const ProfileSidebarNav = memo(function ProfileSidebarNav({
  tabs = [],
  activeTab = 'overview',
  onSelectTab,
  menuGroups = [],
  onLogout,
}) {
  return (
    <nav className="space-y-6">
      {menuGroups.map((group) => (
        <div key={group.title} className="space-y-1">
          <p className="px-3 text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#8a807a]">
            {group.title}
          </p>
          <div className="space-y-0.5 pt-1">
            {group.items.map((tab) => {
              const active = tab.id === activeTab

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`flex w-full items-center justify-between rounded-[14px] px-3.5 py-2.5 text-xs font-bold transition cursor-pointer ${
                    active
                      ? 'bg-[#1c1713] text-white shadow-xs'
                      : 'text-[#5d534f] hover:bg-[#fffaf7] hover:text-[#1c1713]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <i
                      className={`fa-solid ${tab.icon} text-xs ${
                        active ? 'text-[#b0875a]' : 'text-[#8a807a]'
                      }`}
                    />
                    <span className="truncate">{tab.label}</span>
                  </div>

                  {tab.badge !== undefined && tab.badge !== null && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[9px] font-extrabold shrink-0 ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-[#f1e8e2] text-[#8a807a]'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      ))}

      {onLogout && (
        <div className="pt-2 border-t border-[#efe4dc]">
          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center gap-2.5 rounded-[14px] px-3.5 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50 transition cursor-pointer"
          >
            <i className="fa-solid fa-arrow-right-from-bracket text-xs text-red-500" />
            <span>Sign Out</span>
          </button>
        </div>
      )}
    </nav>
  )
})

export default ProfileSidebarNav
