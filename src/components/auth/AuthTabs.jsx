/**
 * AuthTabs — Mode switcher between "Sign In" and "Create Account"
 */
export default function AuthTabs({ mode, onChangeMode }) {
  return (
    <div className="flex rounded-full bg-[#f0e8e0] p-1 mb-6 sm:mb-8">
      <button
        type="button"
        onClick={() => onChangeMode('login')}
        className={`flex-1 rounded-full py-2 text-xs font-bold uppercase tracking-[0.14em] transition cursor-pointer ${
          mode === 'login'
            ? 'bg-white text-[#1c1713] shadow-xs'
            : 'text-[#8a807a] hover:text-[#1c1713]'
        }`}
      >
        Sign In
      </button>
      <button
        type="button"
        onClick={() => onChangeMode('signup')}
        className={`flex-1 rounded-full py-2 text-xs font-bold uppercase tracking-[0.14em] transition cursor-pointer ${
          mode === 'signup'
            ? 'bg-white text-[#1c1713] shadow-xs'
            : 'text-[#8a807a] hover:text-[#1c1713]'
        }`}
      >
        Create Account
      </button>
    </div>
  )
}
