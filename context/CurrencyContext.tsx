
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type CurrencyType = 'INR' | 'PKR' | 'BDT' | 'USD';

interface CurrencyContextProps {
  currency: CurrencyType;
  symbol: string;
  isLoading: boolean;
  convertPrice: (baseInr: number) => number;
  formatPrice: (baseInr: number) => string;
}

const CurrencyContext = createContext<CurrencyContextProps | undefined>(undefined);

// Approximate conversion rates relative to INR (SoloCloud's base currency)
const CONVERSION_RATES: Record<CurrencyType, number> = {
  INR: 1,
  PKR: 3.32,
  BDT: 1.42,
  USD: 0.012,
};

const CURRENCY_SYMBOLS: Record<CurrencyType, string> = {
  INR: '₹',
  PKR: 'Rs',
  BDT: '৳',
  USD: '$',
};

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [currency, setCurrency] = useState<CurrencyType>('INR');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const detectLocation = async () => {
      // List of free geolocation APIs to try in order
      const endpoints = [
        'https://ipapi.co/json/',
        'https://api.country.is', // Backup lightweight API
      ];

      for (const url of endpoints) {
        try {
          const response = await fetch(url);
          if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
          
          const data = await response.json();
          const countryCode = (data.country_code || data.country || '').toUpperCase();
          
          if (countryCode === 'PK') {
            setCurrency('PKR');
          } else if (countryCode === 'BD') {
            setCurrency('BDT');
          } else if (countryCode === 'IN') {
            setCurrency('INR');
          } else if (countryCode) {
            // Default to USD for any other detected country
            setCurrency('USD');
          } else {
            continue; // Try next endpoint if country code is missing
          }
          
          // If we reached here and set a currency, we can stop
          setIsLoading(false);
          return;
        } catch (error) {
          console.warn(`Failed to fetch from ${url}:`, error);
          // Continue to next endpoint
        }
      }

      // If all fails, default to INR and stop loading
      console.error('All location detection methods failed. Defaulting to INR.');
      setCurrency('INR');
      setIsLoading(false);
    };

    detectLocation();
  }, []);

  const convertPrice = (baseInr: number) => {
    return Math.round(baseInr * CONVERSION_RATES[currency]);
  };

  const formatPrice = (baseInr: number) => {
    const converted = convertPrice(baseInr);
    const symbol = CURRENCY_SYMBOLS[currency];
    return `${symbol}${converted.toLocaleString()}`;
  };

  return (
    <CurrencyContext.Provider 
      value={{ 
        currency, 
        symbol: CURRENCY_SYMBOLS[currency], 
        isLoading, 
        convertPrice, 
        formatPrice 
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
