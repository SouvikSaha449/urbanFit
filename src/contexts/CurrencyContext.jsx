'use client'

import { createContext, useContext, useEffect, useState } from 'react'

export const CURRENCIES = {
  INR: { code: 'INR', symbol: '₹', rate: 1, label: 'INR (₹)', flag: '🇮🇳' },
  USD: { code: 'USD', symbol: '$', rate: 0.012, label: 'USD ($)', flag: '🇺🇸' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.011, label: 'EUR (€)', flag: '🇪🇺' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.0095, label: 'GBP (£)', flag: '🇬🇧' },
  AED: { code: 'AED', symbol: 'AED ', rate: 0.044, label: 'AED (د.إ)', flag: '🇦🇪' },
}

const STORAGE_KEY = 'urbanfit_selected_currency'

const CurrencyContext = createContext({
  currency: CURRENCIES.INR,
  setCurrencyCode: () => {},
  formatPrice: (amountInInr) => '',
  convertPrice: (amountInInr) => 0,
})

export function CurrencyProvider({ children }) {
  const [currencyCode, setCurrencyCodeState] = useState('INR')

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved && CURRENCIES[saved]) {
          setCurrencyCodeState(saved)
        }
      } catch {}
    })
  }, [])

  const currentCurrency = CURRENCIES[currencyCode] || CURRENCIES.INR

  function setCurrencyCode(code) {
    if (CURRENCIES[code]) {
      setCurrencyCodeState(code)
      try {
        localStorage.setItem(STORAGE_KEY, code)
      } catch {}
    }
  }

  function convertPrice(amountInInr) {
    if (!amountInInr || isNaN(amountInInr)) return 0
    return Math.round(amountInInr * currentCurrency.rate)
  }

  function formatPrice(amountInInr) {
    const converted = convertPrice(amountInInr)
    if (currencyCode === 'INR') {
      return `₹${Number(converted).toLocaleString('en-IN')}`
    }
    return `${currentCurrency.symbol}${Number(converted).toLocaleString('en-US')}`
  }

  return (
    <CurrencyContext.Provider
      value={{
        currency: currentCurrency,
        currencyCode,
        setCurrencyCode,
        convertPrice,
        formatPrice,
        currencies: Object.values(CURRENCIES),
      }}
    >
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  return useContext(CurrencyContext)
}
