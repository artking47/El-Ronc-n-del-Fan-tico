import React, { useState } from 'react';
import { Sun, Moon, Menu, X, Radio, Calendar, Ticket, Trophy, FileText, Image, Tv, Award, Lock } from 'lucide-react';
import logoMagallanes from '../assets/logo-magallanes.png';

export default function Header({ activeTab, setActiveTab, theme, toggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'marcadores', label: 'Marcadores', icon: Award, isPronto: true },
    { id: 'calendario', label: 'Calendario', icon: Calendar, isPronto: false },
    { id: 'entradas', label: 'Entradas', icon: Ticket, isPronto: true },
    { id: 'posiciones', label: 'Posiciones', icon: Trophy, isPronto: false },
    { id: 'noticias', label: 'Noticias', icon: FileText, isPronto: false },
    { id: 'wallpapers', label: 'Wallpapers', icon: Image, isPronto: true },
    { id: 'radio', label: 'Emisora', icon: Radio, isPronto: true },
    { id: 'vivo', label: 'En Vivo', icon: Tv, isPronto: true },
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="logo-container" onClick={() => handleTabClick('home')} style={{ display: 'flex', alignItems: 'center' }}>
        <img src={logoMagallanes} alt="Logo Magallanes" style={{ height: '34px', width: 'auto', marginRight: '8px' }} />
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', letterSpacing: '1px' }}>MAGALLANES</span>
        <span className="nav-badge athletic-skew" style={{ fontSize: '0.75rem', fontWeight: 800, color: '#050f21', background: 'var(--color-accent)', padding: '2px 8px', borderRadius: '3px', marginLeft: '10px' }}>
          <span className="skew-inner">FAN CORNER</span>
        </span>
      </div>

      {/* Desktop Links */}
      <div className="nav-links">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-item athletic-skew ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => handleTabClick(item.id)}
              style={item.isPronto ? { opacity: 0.85 } : {}}
            >
              <span className="skew-inner" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Icon size={16} />
                <span>{item.label}</span>
                {item.isPronto && (
                  <Lock size={10} style={{ color: 'var(--color-accent)', opacity: 0.7 }} />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className="navbar-right">
        {/* Theme toggle */}
        <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle Theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Mobile menu toggle */}
        <button
          className="mobile-nav-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Links */}
      {mobileMenuOpen && (
        <div className="nav-links mobile-open">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item athletic-skew ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => handleTabClick(item.id)}
                style={{ width: '100%', justifyContent: 'flex-start', opacity: item.isPronto ? 0.85 : 1 }}
              >
                <span className="skew-inner" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Icon size={16} />
                  <span>{item.label}</span>
                  {item.isPronto && (
                    <Lock size={10} style={{ color: 'var(--color-accent)', opacity: 0.7 }} />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}
