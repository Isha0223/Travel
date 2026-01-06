import { createContext, useState, useMemo } from "react";

export const CurrencyContext = createContext();

export function CurrencyProvider({ children }) {
  const countries = [
    { code: "US", name: "United States", currency: "USD", symbol: "$", rate: 0.012 },
    { code: "GB", name: "United Kingdom", currency: "GBP", symbol: "£", rate: 0.0095 },
    { code: "FR", name: "France", currency: "EUR", symbol: "€", rate: 0.011 },
    { code: "DE", name: "Germany", currency: "EUR", symbol: "€", rate: 0.011 },
    { code: "JP", name: "Japan", currency: "JPY", symbol: "¥", rate: 1.8 },
    { code: "CN", name: "China", currency: "CNY", symbol: "¥", rate: 0.086 },
    { code: "AU", name: "Australia", currency: "AUD", symbol: "A$", rate: 0.018 },
    { code: "CA", name: "Canada", currency: "CAD", symbol: "C$", rate: 0.016 },
    { code: "BR", name: "Brazil", currency: "BRL", symbol: "R$", rate: 0.061 },
    { code: "ZA", name: "South Africa", currency: "ZAR", symbol: "R", rate: 0.22 },
    { code: "AE", name: "UAE", currency: "AED", symbol: "د.إ", rate: 0.044 },
    { code: "SG", name: "Singapore", currency: "SGD", symbol: "S$", rate: 0.016 },
    { code: "NZ", name: "New Zealand", currency: "NZD", symbol: "NZ$", rate: 0.02 },
    { code: "RU", name: "Russia", currency: "RUB", symbol: "₽", rate: 1.1 },
    { code: "IT", name: "Italy", currency: "EUR", symbol: "€", rate: 0.011 }
  ];

  const [amount, setAmount] = useState(1);
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [baseCurrency, setBaseCurrency] = useState("INR"); // INR or FOREIGN

  // ✅ TWO-WAY CONVERSION
  const convertedAmount = useMemo(() => {
    if (!amount || amount <= 0) return "0.00";

    let result = 0;

    if (baseCurrency === "INR") {
      // INR → Foreign
      result = amount * selectedCountry.rate;
    } else {
      // Foreign → INR
      result = amount / selectedCountry.rate;
    }

    return result.toFixed(2);
  }, [amount, selectedCountry, baseCurrency]);

  return (
    <CurrencyContext.Provider
      value={{
        countries,
        selectedCountry,
        setSelectedCountry,
        amount,
        setAmount,
        convertedAmount,
        baseCurrency,
        setBaseCurrency
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}
