
import React from 'react';
import { Server, Cpu, Globe, Shield, Zap, Users, CreditCard, LayoutDashboard } from 'lucide-react';

export const COLORS = {
  deepCloudBlue: '#0B4F8C',
  skyBlue: '#3B82F6',
  powderBlue: '#BFDBFE',
  cyanBlue: '#06B6D4',
  darkBg: '#000000',
  panelBg: '#111111',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444'
};

export const NAVIGATION = {
  products: [
    { name: 'Minecraft Hosting', href: '/minecraft-hosting', icon: <Server className="w-4 h-4" /> },
    { name: 'VPS Hosting', href: '/vps-hosting', icon: <Cpu className="w-4 h-4" /> },
    { name: 'Windows RDP', href: '/windows-rdp', icon: <LayoutDashboard className="w-4 h-4" /> },
    { name: 'Domain Services', href: '/domains', icon: <Globe className="w-4 h-4" /> },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Careers', href: '/careers' },
    { name: 'Blog', href: '/blog' },
  ],
  legal: [
    { name: 'Terms of Service', href: '/legal/terms' },
    { name: 'Privacy Policy', href: '/legal/privacy' },
    { name: 'Refund Policy', href: '/legal/refunds' },
  ]
};

export const LOCATIONS = [
  { id: 'mumbai', name: 'Mumbai, India', flag: '🇮🇳', basePing: 18, x: '72%', y: '58%' },
  { id: 'frankfurt', name: 'Frankfurt, Germany', flag: '🇩🇪', basePing: 32, x: '48%', y: '35%' },
  { id: 'singapore', name: 'Singapore', flag: '🇸🇬', basePing: 45, x: '82%', y: '72%' }
];

export const PRICING_TIERS = {
  minecraft: [
    { name: 'Wood', price: 199, currency: '₹', cpu: '120%', ram: '4 GB', storage: '12 GB', backups: 1, ports: 1, color: '#A16207' },
    { name: 'Iron', price: 299, currency: '₹', cpu: '180%', ram: '6 GB', storage: '18 GB', backups: 2, ports: 2, color: '#94A3B8' },
    { name: 'Gold', price: 399, currency: '₹', cpu: '240%', ram: '8 GB', storage: '24 GB', backups: 3, ports: 3, color: '#EAB308' },
    { name: 'Diamond', price: 599, currency: '₹', cpu: '360%', ram: '12 GB', storage: '36 GB', backups: 4, ports: 3, color: '#06B6D4' },
    { name: 'Netherite', price: 799, currency: '₹', cpu: '480%', ram: '16 GB', storage: '48 GB', backups: 5, ports: 4, color: '#4A3B4F' },
    { name: 'Emerald', price: 1199, currency: '₹', cpu: '720%', ram: '24 GB', storage: '72 GB', backups: 8, ports: 6, color: '#10B981' },
    { name: 'End', price: 1599, currency: '₹', cpu: '960%', ram: '32 GB', storage: '96 GB', backups: 10, ports: 8, color: '#C084FC' },
  ],
  vps_intel: [
    { name: 'Nano', price: 550, currency: '₹', vCore: '1', ram: '6 GB', storage: '40 GB NVMe', traffic: '5 TB', color: '#3B82F6' },
    { name: 'Core', price: 750, currency: '₹', vCore: '2', ram: '8 GB', storage: '50 GB NVMe', traffic: '10 TB', color: '#60A5FA' },
    { name: 'Prime', price: 999, currency: '₹', vCore: '4', ram: '12 GB', storage: '100 GB NVMe', traffic: '15 TB', color: '#93C5FD' },
    { name: 'Turbo', price: 1350, currency: '₹', vCore: '4', ram: '16 GB', storage: '150 GB NVMe', traffic: '20 TB', color: '#BFDBFE' },
    { name: 'Ultra', price: 1850, currency: '₹', vCore: '6', ram: '24 GB', storage: '200 GB NVMe', traffic: '25 TB', color: '#DBEAFE' },
    { name: 'Titan', price: 2450, currency: '₹', vCore: '6', ram: '36 GB', storage: '250 GB NVMe', traffic: '30 TB', color: '#EFF6FF' },
    { name: 'Beast', price: 3200, currency: '₹', vCore: '8', ram: '48 GB', storage: '300 GB NVMe', traffic: '35 TB', color: '#06B6D4' },
    { name: 'Omega', price: 4500, currency: '₹', vCore: '8', ram: '64 GB', storage: '350 GB NVMe', traffic: '40 TB', color: '#0891B2' },
  ],
  vps_ryzen: [
    { name: 'Spark', price: 550, currency: '₹', vCore: '1', ram: '2 GB', storage: '20 GB NVMe', traffic: '5 TB', color: '#F87171' },
    { name: 'Pulse', price: 750, currency: '₹', vCore: '1', ram: '4 GB', storage: '25 GB NVMe', traffic: '10 TB', color: '#EF4444' },
    { name: 'Blaze', price: 999, currency: '₹', vCore: '2', ram: '6 GB', storage: '50 GB NVMe', traffic: '15 TB', color: '#DC2626' },
    { name: 'Storm', price: 1350, currency: '₹', vCore: '2', ram: '8 GB', storage: '50 GB NVMe', traffic: '20 TB', color: '#B91C1C' },
    { name: 'Nova', price: 1850, currency: '₹', vCore: '3', ram: '12 GB', storage: '75 GB NVMe', traffic: '25 TB', color: '#991B1B' },
    { name: 'Inferno', price: 2350, currency: '₹', vCore: '4', ram: '16 GB', storage: '120 GB NVMe', traffic: '30 TB', color: '#7F1D1D' },
    { name: 'Hyper', price: 3150, currency: '₹', vCore: '6', ram: '24 GB', storage: '160 GB NVMe', traffic: '35 TB', color: '#EF4444' },
    { name: 'Eclipse', price: 3900, currency: '₹', vCore: '6', ram: '32 GB', storage: '200 GB NVMe', traffic: '40 TB', color: '#000000' },
  ],
  rdp_intel: [
    { name: 'Nano', price: 550, currency: '₹', vCore: '1', ram: '6 GB', storage: '40 GB NVMe', traffic: '5 TB', color: '#3B82F6' },
    { name: 'Core', price: 750, currency: '₹', vCore: '2', ram: '8 GB', storage: '50 GB NVMe', traffic: '10 TB', color: '#60A5FA' },
    { name: 'Prime', price: 999, currency: '₹', vCore: '4', ram: '12 GB', storage: '100 GB NVMe', traffic: '15 TB', color: '#93C5FD' },
    { name: 'Turbo', price: 1350, currency: '₹', vCore: '4', ram: '16 GB', storage: '150 GB NVMe', traffic: '20 TB', color: '#BFDBFE' },
    { name: 'Ultra', price: 1850, currency: '₹', vCore: '6', ram: '24 GB', storage: '200 GB NVMe', traffic: '25 TB', color: '#DBEAFE' },
    { name: 'Titan', price: 2450, currency: '₹', vCore: '6', ram: '36 GB', storage: '250 GB NVMe', traffic: '30 TB', color: '#EFF6FF' },
    { name: 'Beast', price: 3200, currency: '₹', vCore: '8', ram: '48 GB', storage: '300 GB NVMe', traffic: '35 TB', color: '#06B6D4' },
    { name: 'Omega', price: 4500, currency: '₹', vCore: '8', ram: '64 GB', storage: '350 GB NVMe', traffic: '40 TB', color: '#0891B2' },
  ],
  rdp_ryzen: [
    { name: 'Spark', price: 550, currency: '₹', vCore: '1', ram: '2 GB', storage: '20 GB NVMe', traffic: '5 TB', color: '#F87171' },
    { name: 'Pulse', price: 750, currency: '₹', vCore: '1', ram: '4 GB', storage: '25 GB NVMe', traffic: '10 TB', color: '#EF4444' },
    { name: 'Blaze', price: 999, currency: '₹', vCore: '2', ram: '6 GB', storage: '50 GB NVMe', traffic: '15 TB', color: '#DC2626' },
    { name: 'Storm', price: 1350, currency: '₹', vCore: '2', ram: '8 GB', storage: '50 GB NVMe', traffic: '20 TB', color: '#B91C1C' },
    { name: 'Nova', price: 1850, currency: '₹', vCore: '3', ram: '12 GB', storage: '75 GB NVMe', traffic: '25 TB', color: '#991B1B' },
    { name: 'Inferno', price: 2350, currency: '₹', vCore: '4', ram: '16 GB', storage: '120 GB NVMe', traffic: '30 TB', color: '#7F1D1D' },
    { name: 'Hyper', price: 3150, currency: '₹', vCore: '6', ram: '24 GB', storage: '160 GB NVMe', traffic: '35 TB', color: '#EF4444' },
    { name: 'Eclipse', price: 3900, currency: '₹', vCore: '6', ram: '32 GB', storage: '200 GB NVMe', traffic: '40 TB', color: '#000000' },
  ]
};

export const OPERATING_SYSTEMS = [
  { name: 'Ubuntu', versions: ['16.04', '18.04', '20.04', '22.04', '24.04'], logo: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Logo-ubuntu_cof-orange-hex.svg' },
  { name: 'Debian', versions: ['10', '11', '12', '13'], logo: 'https://upload.wikimedia.org/wikipedia/commons/6/66/Openlogo-debian.svg' },
  { name: 'CentOS', versions: ['7', '8', '9'], logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/Centos-logo-light.svg' },
  { name: 'Windows Server', versions: ['2025', '2022', '2019', '2016', '2012r2'], logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Windows_logo_2012.svg' }
];

export const UPGRADE_PRICING = {
  price: 50,
  currency: '₹',
  metrics: '30% CPU, 1GB RAM, 3 GB DISK'
};

export const PAYMENT_METHODS = [
  { 
    region: 'India 🇮🇳', 
    methods: [
      { name: 'UPI', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg' },
      { name: 'PhonePe', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/71/PhonePe_Logo.svg' },
      { name: 'Paytm', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Paytm_Logo_%28standalone%29.svg' },
      { name: 'GPay', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Google_Pay_Logo_%282020%29.svg' }
    ] 
  },
  { 
    region: 'Pakistan 🇵🇰', 
    methods: [
      { name: 'EasyPaisa', logo: 'https://seeklogo.com/images/E/easypaisa-logo-9759885D57-seeklogo.com.png' },
      { name: 'JazzCash', logo: 'https://seeklogo.com/images/J/jazz-cash-logo-829841302F-seeklogo.com.png' }
    ] 
  },
  { 
    region: 'Bangladesh 🇧🇩', 
    methods: [
      { name: 'Bkash', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/88/BKash_Logo.svg' },
      { name: 'Nagad', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Nagad_Logo.svg' }
    ] 
  },
  { 
    region: 'Crypto', 
    methods: [
      { name: 'Bitcoin', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/46/Bitcoin.svg' },
      { name: 'Litecoin', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/Litecoin_Logo.svg' },
      { name: 'Ethereum', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Ethereum_logo_2014.svg' }
    ] 
  },
  { 
    region: 'International ✈️', 
    methods: [
      { name: 'PayPal', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg' },
      { name: 'Visa', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg' },
      { name: 'Mastercard', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg' }
    ] 
  },
];

export const FEATURES = [
  { title: 'Reliability', icon: <Shield className="text-brand-cyan" />, desc: '99.99% Uptime SLA with redundant infrastructure.' },
  { title: 'Affordability', icon: <CreditCard className="text-brand-cyan" />, desc: 'Transparent tiered pricing with zero hidden fees.' },
  { title: 'Transparency', icon: <Zap className="text-brand-cyan" />, desc: 'Real-time monitoring and clear service communication.' },
  { title: 'Community', icon: <Users className="text-brand-cyan" />, desc: 'Responsive support driven by user feedback.' }
];
