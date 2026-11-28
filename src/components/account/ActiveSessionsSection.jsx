import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'

export default function ActiveSessionsSection({ devices, onLogoutAll }) {
  return (
    <div className="rounded-[24px] border border-[#efe4dc] bg-white p-6 sm:p-8 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#efe4dc] pb-4">
        <div>
          <h3 className="text-base font-bold uppercase tracking-wide text-[#1c1713]">
            Active Sessions
          </h3>
          <p className="text-xs text-[#8a807a]">
            Devices currently signed in to your UrbanFit account.
          </p>
        </div>

        {devices.length > 1 && (
          <Button size="sm" variant="ghost" onClick={onLogoutAll}>
            Log out other devices
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {devices.map((device) => (
          <div
            key={device.id}
            className="flex items-center justify-between rounded-[16px] border border-[#efe4dc] p-3.5"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f7eee7] text-sm text-[#b0875a]">
                <i className={`fa-solid ${device.icon}`} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-xs font-bold text-[#1c1713]">{device.name}</p>
                  {device.current && (
                    <Badge variant="gold" size="xs">
                      Current Session
                    </Badge>
                  )}
                </div>
                <p className="text-[10px] text-[#8a807a] mt-0.5">
                  {device.location} · {device.lastActive}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
