import Badge from '@/components/ui/Badge'

export default function SecurityProviderStatus({ providerInfo }) {
  return (
    <div className="rounded-[24px] border border-[#efe4dc] bg-white p-6 sm:p-8 space-y-4">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">
          Authentication & Protection
        </span>
        <div className="flex items-center gap-2.5 mt-1.5">
          <i className={`text-lg ${providerInfo.icon}`} />
          <h3 className="text-base font-bold uppercase tracking-wide text-[#1c1713]">
            {providerInfo.label}
          </h3>
          <Badge variant="gold" size="xs">
            Verified
          </Badge>
        </div>
        <p className="text-xs text-[#5d534f] mt-1 leading-relaxed">
          {providerInfo.detail}
        </p>
      </div>

      {providerInfo.type === 'google' && (
        <div className="rounded-[16px] bg-[#fdfaf7] border border-[#efe4dc] p-4 flex items-start gap-3 text-xs text-[#5d534f]">
          <i className="fa-solid fa-shield-halved text-[#5a8a6a] text-base mt-0.5" />
          <div>
            <p className="font-semibold text-[#1c1713]">Protected by Google Security</p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-[#8a807a]">
              Your account is protected by Google 2-Step Verification and passkeys. Passwords and credentials are managed directly by Google.
            </p>
          </div>
        </div>
      )}

      {providerInfo.type === 'phone' && (
        <div className="rounded-[16px] bg-[#fdfaf7] border border-[#efe4dc] p-4 flex items-start gap-3 text-xs text-[#5d534f]">
          <i className="fa-solid fa-mobile-screen-button text-[#5a8a6a] text-base mt-0.5" />
          <div>
            <p className="font-semibold text-[#1c1713]">Passwordless Mobile OTP Security</p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-[#8a807a]">
              Sign in securely with one-time verification codes sent to your phone. No passwords are stored.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
