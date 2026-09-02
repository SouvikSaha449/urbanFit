import { useState } from 'react'
import InteractiveStars from '../ui/InteractiveStars'

// Form inside the review modal. Handles its own local state.
// product: for context display, onClose: close modal, onSubmit: (review) => void
export default function WriteReviewForm({ product, onClose, onSubmit }) {
  const [rating, setRating] = useState(0)
  const [name, setName]     = useState('')
  const [title, setTitle]   = useState('')
  const [text, setText]     = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function validate() {
    const e = {}
    if (rating === 0)                      e.rating = 'Please select a star rating.'
    if (!name.trim())                      e.name   = 'Please enter your name.'
    if (text.trim().length < 20)           e.text   = 'Review must be at least 20 characters.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    onSubmit({
      name: name.trim(),
      title: title.trim() || null,
      rating,
      text: text.trim(),
      date: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
      verified: false,
      userSubmitted: true,
    })
    setSubmitted(true)
  }

  const inputCls = (field) =>
    `w-full rounded-[12px] border bg-white px-4 py-3 text-sm text-[#1c1713] outline-none transition focus:border-[#b0875a] placeholder:text-[#a99d95] ${
      errors[field] ? 'border-[#b56c51] bg-[#fff9f7]' : 'border-[#d9cdc4]'
    }`

  const FieldError = ({ field }) =>
    errors[field] ? (
      <p className="mt-1.5 flex items-center gap-1 text-[11px] text-[#b56c51]">
        <i className="fa-solid fa-circle-exclamation text-[10px]" /> {errors[field]}
      </p>
    ) : null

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
          className="mt-6 rounded-full bg-[#1c1713] px-8 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#b0875a]"
        >
          Done
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Star rating */}
      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">
          Overall rating <span className="text-[#b56c51]">*</span>
        </label>
        <InteractiveStars value={rating} onChange={setRating} />
        <FieldError field="rating" />
      </div>

      {/* Name */}
      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">
          Your name <span className="text-[#b56c51]">*</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: '' })) }}
          placeholder="e.g. Ananya R."
          className={inputCls('name')}
        />
        <FieldError field="name" />
      </div>

      {/* Headline (optional) */}
      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">
          Review headline{' '}
          <span className="font-normal normal-case tracking-normal text-[#a99d95]">(optional)</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Love the fit!"
          className={inputCls('title')}
        />
      </div>

      {/* Review body */}
      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">
          Your review <span className="text-[#b56c51]">*</span>
        </label>
        <textarea
          value={text}
          onChange={(e) => { setText(e.target.value); setErrors((p) => ({ ...p, text: '' })) }}
          placeholder="Tell other shoppers what you think about the fit, quality, and comfort…"
          rows={4}
          className={`${inputCls('text')} resize-none leading-6`}
        />
        <div className="mt-1 flex items-center justify-between">
          <FieldError field="text" />
          <span className={`text-[11px] ${text.length < 20 ? 'text-[#a99d95]' : 'text-[#5a8a6a]'}`}>
            {text.length} / 20 min
          </span>
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-[#1c1713] py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#b0875a]"
      >
        <i className="fa-solid fa-paper-plane mr-2 text-xs" />
        Publish review
      </button>
    </form>
  )
}
