import { useState } from 'react'
import BaseModal from '../ui/BaseModal'
import SegmentedControl from '../ui/SegmentedControl'

export default function SizeGuide({ isOpen, onClose, onOpen, showTrigger = true, zIndex = 'z-[1300]' }) {
  const [unit, setUnit] = useState('cm') // 'cm' | 'in'

  const cmData = [
    { size: 'XS', chest: '80–84', waist: '64–68', hip: '88–92' },
    { size: 'S',  chest: '84–88', waist: '68–72', hip: '92–96' },
    { size: 'M',  chest: '88–94', waist: '72–78', hip: '96–102' },
    { size: 'L',  chest: '94–100', waist: '78–84', hip: '102–108' },
    { size: 'XL', chest: '100–108', waist: '84–92', hip: '108–116' },
  ]

  const inData = [
    { size: 'XS', chest: '31.5–33', waist: '25–27', hip: '34.5–36' },
    { size: 'S',  chest: '33–34.5', waist: '27–28.5', hip: '36–38' },
    { size: 'M',  chest: '34.5–37', waist: '28.5–31', hip: '38–40' },
    { size: 'L',  chest: '37–39.5', waist: '31–33', hip: '40–42.5' },
    { size: 'XL', chest: '39.5–42.5', waist: '33–36', hip: '42.5–45.5' },
  ]

  const data = unit === 'cm' ? cmData : inData

  return (
    <>
      {/* Sleek inline trigger button */}
      {showTrigger && (
        <button
          type="button"
          onClick={onOpen}
          className="group inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#8a807a] hover:text-[#1c1713] transition cursor-pointer"
          aria-haspopup="dialog"
        >
          <i className="fa-solid fa-ruler-horizontal text-[#b0875a] text-[10px] group-hover:rotate-45 transition-transform duration-200" />
          <span className="underline underline-offset-4 decoration-[#efe4dc] group-hover:decoration-[#1c1713]">
            Size Guide
          </span>
        </button>
      )}

      {/* Modal Dialog */}
      <BaseModal
        isOpen={isOpen}
        onClose={onClose}
        subtitle="UrbanFit Measurements"
        title="Size & Fit Guide"
        maxWidth="max-w-lg"
        zIndex={zIndex}
      >
        {/* Unit Switcher */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#5d534f]">Standard Body Dimensions</span>
          <SegmentedControl
            options={[
              { value: 'cm', label: 'CM' },
              { value: 'in', label: 'INCHES' },
            ]}
            value={unit}
            onChange={setUnit}
            size="sm"
          />
        </div>

        {/* Table */}
        <div className="mt-3 overflow-hidden rounded-[16px] border border-[#efe4dc] bg-[#fffaf7]">
          <table className="w-full text-center text-xs">
            <thead>
              <tr className="border-b border-[#efe4dc] bg-[#f7f2ee] text-[10px] font-bold uppercase tracking-[0.14em] text-[#8a807a]">
                <th className="py-2.5 px-3 text-left">Size</th>
                <th className="py-2.5 px-3">Chest ({unit})</th>
                <th className="py-2.5 px-3">Waist ({unit})</th>
                <th className="py-2.5 px-3">Hip ({unit})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#efe4dc] text-[#4d4541]">
              {data.map((row) => (
                <tr key={row.size} className="hover:bg-white transition-colors">
                  <td className="py-2.5 px-3 text-left font-bold text-[#1c1713]">{row.size}</td>
                  <td className="py-2.5 px-3">{row.chest}</td>
                  <td className="py-2.5 px-3">{row.waist}</td>
                  <td className="py-2.5 px-3">{row.hip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Measurement Tips */}
        <div className="mt-4 rounded-[14px] bg-[#f7f2ee] p-3.5 text-xs text-[#5d534f] space-y-1.5">
          <p className="font-bold text-[#1c1713] flex items-center gap-1.5">
            <i className="fa-solid fa-lightbulb text-[#b0875a]" />
            How to Measure:
          </p>
          <ul className="list-disc list-inside space-y-1 text-[11px] text-[#4d4541]">
            <li><strong>Chest:</strong> Measure around the fullest part of your chest, keeping tape horizontal.</li>
            <li><strong>Waist:</strong> Measure around your natural waistline (narrowest part).</li>
            <li><strong>Hips:</strong> Measure around the fullest part of your hips and seat.</li>
          </ul>
        </div>

        {/* Footer */}
        <div className="mt-5 flex items-center justify-between pt-3 border-t border-[#efe4dc]">
          <span className="text-[11px] text-[#8a807a]">Between sizes? Order one size up for a relaxed fit.</span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#1c1713] px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b0875a] transition cursor-pointer"
          >
            Got It
          </button>
        </div>
      </BaseModal>
    </>
  )
}
