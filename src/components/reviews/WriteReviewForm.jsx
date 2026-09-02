import { useState } from 'react'
import InteractiveStars from '../ui/InteractiveStars'
import { useCurrency } from '../../contexts/CurrencyContext'

function FieldError({ error }) {
  if (!error) return null
  return (
    <p className="mt-1.5 flex items-center gap-1 text-[11px] text-[#b56c51]">
      <i className="fa-solid fa-circle-exclamation text-[10px]" /> {error}
    </p>
  )
}

const STAR_SENTIMENTS = {
  5: 'Outstanding (5/5)',
  4: 'Very Good (4/5)',
  3: 'Average (3/5)',
  2: 'Fair (2/5)',
  1: 'Poor (1/5)',
}

// Universal E-Commerce Review Modal (Nike / Alo Yoga / Lululemon / H&M / Zara Benchmark)
export default function WriteReviewForm({ product, onClose, onSubmit }) {
  const { formatPrice } = useCurrency()
  const isFootwear = Boolean(
    product.category?.includes('shoes') ||
    product.category?.includes('sneakers') ||
    product.category?.includes('footwear')
  )

  const [rating, setRating]       = useState(5)
  const [fit, setFit]             = useState('True to Size')
  const [width, setWidth]         = useState('Standard')
  const [recommend, setRecommend] = useState(true)
  const [name, setName]           = useState('')
  const [title, setTitle]         = useState('')
  const [text, setText]           = useState('')
  const [errors, setErrors]       = useState({})
  const [submitted, setSubmitted] = useState(false)

  function validate() {
    const e = {}
    if (!rating)      e.rating = 'Please select a star rating.'
    if (!name.trim()) e.name   = 'Please enter your name.'
    if (!text.trim()) e.text   = 'Please enter your review.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    onSubmit({
      name: name.trim(),
      title: title.trim() || null,
      rating: Number(rating),
      fitTag: fit,
      widthTag: isFootwear ? width : null,
      recommend,
      text: text.trim(),
      date: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
      verified: true,
      userSubmitted: true,
    })
    setSubmitted(true)
  }

  const inputCls = (field) =>
    `w-full rounded-[12px] border bg-white px-4 py-3 text-sm text-[#1c1713] outline-none transition focus:border-[#b0875a] placeholder:text-[#a99d95] ${
      errors[field] ? 'border-[#b56c51] bg-[#fff9f7]' : 'border-[#d9cdc4]'
    }`

  if (submitted) {
    return (
      <div className="flex flex-col items-center py-8 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#b0875a] text-2xl text-white shadow-[0_8px_24px_rgba(176,135,90,0.35)]">
          <i className="fa-solid fa-check" />
        </div>
        <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#8a807a]">Thank you!</p>
        <h3 className="mt-2 text-xl font-bold uppercase tracking-[0.1em] text-[#1c1713]">Review published</h3>
        <p className="mt-3 text-sm leading-6 text-[#4d4541]">
          Your review for <span className="font-semibold text-[#1c1713]">{product.title}</span> has been posted.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 rounded-full bg-[#1c1713] px-8 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#b0875a] cursor-pointer"
        >
          Done
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
      {/* 1. Visual Product Header (Alo Yoga / Nike / Zara Benchmark) */}
      <div className="flex items-center gap-3.5 rounded-[18px] border border-[#efe4dc] bg-[#fffaf7] p-3 shadow-2xs">
        <img
          src={product.image}
          alt={product.title}
          className="h-14 w-12 rounded-[10px] object-cover bg-[#f5f1ee] shrink-0 border border-[#efe4dc]"
        />
        <div className="min-w-0 flex-1">
          <span className="inline-block rounded-full bg-white px-2 py-0.5 text-[8.5px] font-bold uppercase tracking-wider text-[#8a807a] border border-[#efe4dc]">
            {product.category?.replaceAll('-', ' ')}
          </span>
          <p className="text-xs sm:text-sm font-bold text-[#1c1713] truncate mt-0.5">{product.title}</p>
          <p className="text-xs font-semibold text-[#b0875a]">{formatPrice(product.price)}</p>
        </div>
      </div>

      {/* 2. Direct Overall Star Rating with Dynamic Sentiment */}
      <div className="rounded-[18px] border border-[#efe4dc] bg-white p-4 shadow-2xs">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">
            Overall Rating <span className="text-[#b56c51]">*</span>
          </p>
          <span className="text-xs font-bold text-[#b0875a]">
            {STAR_SENTIMENTS[rating] || 'Click to rate'}
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-3">
          <InteractiveStars
            value={rating}
            onChange={(val) => {
              setRating(val)
              if (errors.rating) setErrors((p) => ({ ...p, rating: '' }))
            }}
            size="lg"
          />
        </div>
        <FieldError error={errors.rating} />
      </div>

      {/* 3. Category-Aware Sizing & Fit Section */}
      <div className="rounded-[18px] border border-[#efe4dc] bg-[#fffaf7] p-4 space-y-4">
        {/* Sizing / Fit Experience */}
        <div>
          <div className="mb-1.5 flex justify-between items-center text-xs font-semibold text-[#1c1713]">
            <span>{isFootwear ? 'Shoe Sizing' : 'Fit Experience'}</span>
            <span className="text-[11px] font-bold text-[#b0875a]">{fit}</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {['Runs Small', 'True to Size', 'Runs Large'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setFit(tag)}
                className={`py-2 px-1 rounded-[10px] border text-[10px] font-bold transition flex items-center justify-center cursor-pointer ${
                  fit === tag
                    ? 'border-[#1c1713] bg-[#1c1713] text-white shadow-xs'
                    : 'border-[#d9cdc4] bg-white text-[#4d4541] hover:border-[#b0875a]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Footwear-Specific Metric: Width Feel (Nike / On Running / Allbirds) */}
        {isFootwear && (
          <div className="pt-2 border-t border-[#efe4dc]/70">
            <div className="mb-1.5 flex justify-between items-center text-xs font-semibold text-[#1c1713]">
              <span>Width Feel</span>
              <span className="text-[11px] font-bold text-[#b0875a]">{width}</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {['Narrow', 'Standard', 'Wide'].map((wTag) => (
                <button
                  key={wTag}
                  type="button"
                  onClick={() => setWidth(wTag)}
                  className={`py-2 px-1 rounded-[10px] border text-[10px] font-bold transition flex items-center justify-center cursor-pointer ${
                    width === wTag
                      ? 'border-[#1c1713] bg-[#1c1713] text-white shadow-xs'
                      : 'border-[#d9cdc4] bg-white text-[#4d4541] hover:border-[#b0875a]'
                  }`}
                >
                  {wTag}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 4. Recommendation Toggle (Nike / Lululemon / Zara) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-[16px] border border-[#efe4dc] bg-white p-3.5 shadow-2xs">
        <span className="text-xs font-semibold text-[#1c1713]">Would you recommend this item?</span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setRecommend(true)}
            className={`px-3.5 py-1.5 rounded-full border text-[10.5px] font-bold transition cursor-pointer flex items-center gap-1.5 ${
              recommend
                ? 'border-[#3b724e] bg-[#f2f8f4] text-[#3b724e]'
                : 'border-[#d9cdc4] bg-white text-[#8a807a]'
            }`}
          >
            <i className="fa-solid fa-thumbs-up text-xs" />
            <span>Yes</span>
          </button>
          <button
            type="button"
            onClick={() => setRecommend(false)}
            className={`px-3.5 py-1.5 rounded-full border text-[10.5px] font-bold transition cursor-pointer flex items-center gap-1.5 ${
              !recommend
                ? 'border-[#b56c51] bg-[#fff5f2] text-[#b56c51]'
                : 'border-[#d9cdc4] bg-white text-[#8a807a]'
            }`}
          >
            <i className="fa-solid fa-thumbs-down text-xs" />
            <span>No</span>
          </button>
        </div>
      </div>

      {/* 5. Reviewer Name */}
      <div>
        <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">
          Your name <span className="text-[#b56c51]">*</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: '' })) }}
          placeholder="e.g. Ananya R."
          className={inputCls('name')}
        />
        <FieldError error={errors.name} />
      </div>

      {/* 6. Review Headline */}
      <div>
        <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">
          Review headline{' '}
          <span className="font-normal normal-case tracking-normal text-[#a99d95]">(optional)</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Extremely comfortable, true to size!"
          className={inputCls('title')}
        />
      </div>

      {/* 7. Review Text Body */}
      <div>
        <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">
          Your review <span className="text-[#b56c51]">*</span>
        </label>
        <textarea
          value={text}
          onChange={(e) => { setText(e.target.value); setErrors((p) => ({ ...p, text: '' })) }}
          placeholder="Tell other shoppers what you think about the fit, quality, and comfort…"
          rows={3}
          maxLength={500}
          className={`${inputCls('text')} resize-none leading-relaxed`}
        />
        <div className="mt-1 flex items-center justify-between">
          <FieldError error={errors.text} />
          <span className="text-[11px] text-[#8a807a]">
            {text.length} / 500
          </span>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full rounded-full bg-[#1c1713] py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#b0875a] shadow-md cursor-pointer flex items-center justify-center gap-2"
      >
        <i className="fa-solid fa-paper-plane text-xs" />
        <span>Publish Review</span>
      </button>
    </form>
  )
}
