import { useMemo, useCallback } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import PageShell from '../components/ui/PageShell'
import PageHeaderNav from '../components/ui/PageHeaderNav'
import ProfileHeader from '../components/account/ProfileHeader'
import ProfileSidebarNav from '../components/account/ProfileSidebarNav'
import OverviewTab from '../components/account/OverviewTab'
import OrdersTab from '../components/account/OrdersTab'
import WalletTab from '../components/account/WalletTab'
import CouponsTab from '../components/account/CouponsTab'
import AddressesTab from '../components/account/AddressesTab'
import PaymentMethodsTab from '../components/account/PaymentMethodsTab'
import SecurityTab from '../components/account/SecurityTab'
import SupportTicketsTab from '../components/account/SupportTicketsTab'
import PreferencesTab from '../components/account/PreferencesTab'
import ProfileTab from '../components/account/ProfileTab'
import { useOrders } from '../contexts/OrdersContext'

export default function ProfilePage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = searchParams.get('tab') || 'overview'
  const { profile, coins, coupons, orders, tickets, paymentMethods, addresses, logout } = useOrders()
  
  const handleLogout = useCallback(async () => {
    await logout()
    navigate('/login')
  }, [logout, navigate])

  const tabs = useMemo(
    () => [
      { id: 'overview', label: 'Dashboard', icon: 'fa-table-columns', desc: 'Account overview & reward points' },
      { id: 'orders', label: 'My Orders', icon: 'fa-box', badge: orders.length, desc: 'View past orders, live tracking & invoices' },
      { id: 'wallet', label: 'Wallet & Rewards', icon: 'fa-wallet', badge: `₹${coins?.balance || 250}`, desc: '🪙 1 Coin = ₹1 · Auto-redeemable at checkout' },
      { id: 'coupons', label: 'My Vouchers', icon: 'fa-tag', badge: coupons.length, desc: 'Promotional discount coupons & offers' },
      { id: 'addresses', label: 'Saved Addresses', icon: 'fa-location-dot', badge: addresses.length, desc: 'Manage home & work delivery locations' },
      { id: 'payment', label: 'Payment Methods', icon: 'fa-credit-card', badge: paymentMethods.length, desc: 'Saved Credit/Debit cards & UPI VPAs' },
      { id: 'tickets', label: 'Help & Returns', icon: 'fa-ticket', badge: tickets.filter((t) => t.status === 'In Progress').length || null, desc: 'Track doorstep returns & customer requests' },
      { id: 'preferences', label: 'Fit & Preferences', icon: 'fa-sliders', desc: 'Smart size profiler & notification channels' },
      { id: 'security', label: 'Account Security', icon: 'fa-shield-halved', desc: 'Password, login methods & active session' },
      { id: 'profile', label: 'Personal Info', icon: 'fa-user-pen', desc: 'Full name, email, birthday & avatar' },
    ],
    [orders.length, coins?.balance, coupons.length, addresses.length, paymentMethods.length, tickets]
  )

  const menuGroups = useMemo(
    () => [
      { title: 'Orders & Service', items: tabs.filter((t) => ['orders', 'tickets'].includes(t.id)) },
      { title: 'Perks & Rewards', items: tabs.filter((t) => ['wallet', 'coupons'].includes(t.id)) },
      { title: 'Settings & Security', items: tabs.filter((t) => ['addresses', 'payment', 'preferences', 'security', 'profile'].includes(t.id)) },
    ],
    [tabs]
  )

  const currentTabObj = tabs.find((t) => t.id === activeTab) || tabs[0]

  const setTab = useCallback(
    (tabId) => {
      if (tabId === 'overview') {
        setSearchParams({})
      } else {
        setSearchParams({ tab: tabId })
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [setSearchParams]
  )

  const handleBack = useCallback(() => {
    if (activeTab !== 'overview') {
      setTab('overview')
    } else if (window.history.length > 1) {
      navigate(-1)
    } else {
      navigate('/')
    }
  }, [activeTab, setTab, navigate])

  const profileBreadcrumbs = [
    { label: 'Home', href: '/' },
    ...(activeTab === 'overview'
      ? [{ label: 'My Account' }]
      : [
          { label: 'My Account', onClick: () => setTab('overview') },
          { label: currentTabObj.label },
        ]),
  ]

  return (
    <PageShell maxWidth="max-w-7xl" py="py-6 sm:py-8 lg:py-10">
      {/* Breadcrumb / Back Bar */}
      <PageHeaderNav
        onBack={handleBack}
        backLabel={activeTab !== 'overview' ? 'Back to Dashboard' : 'Back'}
        breadcrumbs={profileBreadcrumbs}
      />

      {/* User Overview Profile Banner */}
      <div className="mt-4 mb-8">
        <ProfileHeader
          profile={profile}
          coins={coins}
          onLogout={handleLogout}
          onSelectTab={setTab}
        />
      </div>

      {/* Main Grid: Sidebar Menu + Tab Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] xl:grid-cols-[300px_1fr] gap-8 items-start">
        {/* Left Sticky Sidebar Menu (Desktop) */}
        <aside className="hidden lg:block sticky top-24 rounded-[24px] border border-[#efe4dc] bg-white p-5 shadow-2xs">
          <ProfileSidebarNav
            tabs={tabs}
            activeTab={activeTab}
            onSelectTab={setTab}
            menuGroups={menuGroups}
            onLogout={handleLogout}
          />
        </aside>

        {/* Right Active Tab Content */}
        <main className="min-w-0">
          {/* Mobile Horizontal Pill Scrollbar */}
          <div className="lg:hidden mb-6 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTab(tab.id)}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#1c1713] text-white shadow-xs'
                    : 'border border-[#efe4dc] bg-white text-[#5d534f]'
                }`}
              >
                <i className={`fa-solid ${tab.icon} text-xs`} />
                <span>{tab.label}</span>
              </button>
            ))}

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50/80 px-4 py-2 text-xs font-bold whitespace-nowrap text-red-600 hover:bg-red-100 transition cursor-pointer"
            >
              <i className="fa-solid fa-arrow-right-from-bracket text-xs" />
              <span>Sign Out</span>
            </button>
          </div>

          {/* Section Title on Sub-pages */}
          {activeTab !== 'overview' && (
            <div className="mb-6">
              <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wider text-[#1c1713]">
                {currentTabObj.label}
              </h2>
              {currentTabObj.desc && (
                <p className="mt-1 text-xs sm:text-sm text-[#8a807a]">
                  {currentTabObj.desc}
                </p>
              )}
            </div>
          )}

          {/* Tab Sub-views */}
          <div className="min-w-0">
            {activeTab === 'overview' && <OverviewTab onNavigate={setTab} />}
            {activeTab === 'orders' && <OrdersTab />}
            {activeTab === 'wallet' && <WalletTab onNavigate={setTab} />}
            {activeTab === 'coupons' && <CouponsTab />}
            {activeTab === 'addresses' && <AddressesTab />}
            {activeTab === 'payment' && <PaymentMethodsTab />}
            {activeTab === 'tickets' && <SupportTicketsTab />}
            {activeTab === 'preferences' && <PreferencesTab />}
            {activeTab === 'security' && <SecurityTab />}
            {activeTab === 'profile' && <ProfileTab />}
          </div>
        </main>
      </div>
    </PageShell>
  )
}
