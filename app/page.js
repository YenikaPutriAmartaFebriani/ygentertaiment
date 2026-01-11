// app/page.js
'use client';

import { useState } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { lightTheme, darkTheme, colorfulTheme } from '../theme/theme';

import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import Card from '../components/Card';

// Tema yang tersedia
const themes = {
  light: lightTheme,
  dark: darkTheme,
  colorful: colorfulTheme
};

/* ========== STYLED COMPONENTS ========== */

/* OFFSET HEADER FIXED */
const PageWrapper = styled.div`
  padding-top: 72px;
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  min-height: 100vh;
  transition: all 0.3s ease;
`;

/* LAYOUT */
const Layout = styled.div`
  display: flex;
  min-height: calc(100vh - 72px);
`;

/* MAIN CONTENT - PERBAIKAN: Tambah min-height untuk footer */
const Main = styled.main`
  flex: 1;
  padding: ${({ theme }) => theme.spacing.large || '24px'};
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  transition: all 0.3s ease;
  width: 100%;
  max-width: 1400px; /* PERBAIKAN: Lebarkan max-width */
  margin: 0 auto;
  min-height: calc(100vh - 200px); /* Untuk pastikan footer di bawah */
`;

/* TITLE */
const Title = styled.h1`
  font-size: 28px;
  margin-bottom: ${({ theme }) => theme.spacing.large || '20px'};
  color: ${({ theme }) => theme.colors.text};
  font-weight: 700;
  text-align: center;
`;

/* SUBTITLE */
const Subtitle = styled.h2`
  font-size: 18px;
  margin: ${({ theme }) => theme.spacing.medium || '16px'} 0;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.85;
  font-weight: 500;
  text-align: center;
`;

/* CARD GRID - PERBAIKAN: Lebarkan grid untuk full width */
const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); /* Lebarkan min width */
  gap: ${({ theme }) => theme.spacing.large || '24px'};
  margin-top: ${({ theme }) => theme.spacing.large || '20px'};
  width: 100%;
  max-width: 100%;
`;

/* CARD DEMO CONTAINER - BARU: Container khusus untuk Card demo */
const CardDemoContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 100%;
  padding: 0;
`;

/* FOOTER DEMO CONTAINER - BARU: Container khusus untuk Footer demo */
const FooterDemoContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 100%;
  padding: 0;
`;

/* SINGLE CARD DEMO - BARU: Style untuk card tunggal */
const SingleCardDemo = styled.div`
  width: 100%;
  max-width: 400px; /* Lebar maksimal untuk card */
  margin: 0 auto ${({ theme }) => theme.spacing.large || '24px'} auto;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

/* CODE BLOCK */
const CodeBlock = styled.pre`
  background-color: ${({ theme }) => theme.name === 'dark' ? '#111827' : '#f3f4f6'};
  color: ${({ theme }) => theme.name === 'dark' ? '#e5e7eb' : '#1f2937'};
  padding: ${({ theme }) => theme.spacing.medium || '16px'};
  border-radius: ${({ theme }) => theme.borderRadius || '10px'};
  margin: ${({ theme }) => theme.spacing.large || '24px'} 0;
  font-size: 13px;
  overflow-x: auto;
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: all 0.3s ease;
  line-height: 1.5;
  width: 100%;
  max-width: 100%;
`;

/* SECTION DEMO - PERBAIKAN: Lebarkan untuk full width */
const DemoSection = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.xlarge || '48px'};
  padding: ${({ theme }) => theme.spacing.large || '24px'};
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius || '12px'};
  transition: all 0.3s ease;
  width: 100%;
  max-width: 100%;
`;

/* CONTROLS PANEL */
const ControlsPanel = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${({ theme }) => theme.spacing.medium || '16px'};
  margin: ${({ theme }) => theme.spacing.large || '24px'} 0;
  padding: ${({ theme }) => theme.spacing.large || '24px'};
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius || '12px'};
  width: 100%;
`;

/* CONTROL GROUP */
const ControlGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.small || '8px'};
`;

/* CONTROL LABEL */
const ControlLabel = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
`;

/* CONTROL INPUT */
const ControlInput = styled.input`
  padding: ${({ theme }) => theme.spacing.small || '8px'};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius || '6px'};
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-size: 14px;
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

/* CONTROL SELECT */
const ControlSelect = styled.select`
  padding: ${({ theme }) => theme.spacing.small || '8px'};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius || '6px'};
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-size: 14px;
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

/* CONTROL CHECKBOX */
const ControlCheckbox = styled.input`
  margin-right: ${({ theme }) => theme.spacing.small || '8px'};
`;

/* CHECKBOX LABEL */
const CheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
`;

/* COMPONENT PREVIEW CONTAINER - PERBAIKAN: Lebarkan untuk full width */
const ComponentPreview = styled.div`
  margin: ${({ theme }) => theme.spacing.large || '24px'} 0;
  padding: ${({ theme }) => theme.spacing.large || '24px'};
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius || '12px'};
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 100%;
`;

/* FULL WIDTH COMPONENT PREVIEW - BARU: Untuk komponen yang perlu full width */
const FullWidthComponentPreview = styled.div`
  margin: ${({ theme }) => theme.spacing.large || '24px'} 0;
  padding: ${({ theme }) => theme.spacing.large || '24px'};
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius || '12px'};
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 100%;
  position: relative;
  left: 50%;
  transform: translateX(-50%);
`;

/* THEME INDICATOR */
const ThemeIndicator = styled.div`
  position: fixed;
  top: 80px;
  right: 20px;
  z-index: 1000;
  padding: 8px 16px;
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  border-radius: ${({ theme }) => theme.borderRadius || '6px'};
  font-size: 12px;
  font-weight: 600;
  box-shadow: ${({ theme }) => theme.shadows.small};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
    box-shadow: ${({ theme }) => theme.shadows.medium};
  }
`;

/* THEME PREVIEW SECTION */
const ThemePreview = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.medium || '16px'};
  margin: ${({ theme }) => theme.spacing.large || '20px'} 0;
  padding: ${({ theme }) => theme.spacing.large || '20px'};
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: ${({ theme }) => theme.borderRadius || '12px'};
  border: 1px solid ${({ theme }) => theme.colors.border};
  justify-content: center;
  flex-wrap: wrap;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

/* THEME BOX */
const ThemeBox = styled.div`
  padding: ${({ theme }) => theme.spacing.large || '20px'};
  border-radius: ${({ theme }) => theme.borderRadius || '8px'};
  cursor: pointer;
  transition: all 0.3s ease;
  min-height: 180px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 280px;

  &[data-active="true"] {
    border: 3px solid ${({ theme }) => theme.colors.primary};
    box-shadow: ${({ theme }) => theme.shadows.medium};
  }

  &[data-active="false"] {
    border: 2px solid ${({ theme }) => theme.colors.border};
  }

  &[data-theme="light"] {
    background-color: #ffffff;
    color: #333333;
  }

  &[data-theme="dark"] {
    background-color: #1f2937;
    color: #f9fafb;
  }

  &[data-theme="colorful"] {
    background: linear-gradient(135deg, #ff6b8b, #20c997);
    color: #ffffff;
  }

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadows.medium};
  }
`;

const ThemeName = styled.h3`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing.small || '10px'};
  font-size: 16px;
  font-weight: 700;
`;

const ThemeInfo = styled.p`
  font-size: 12px;
  text-align: center;
  margin: 4px 0;
  opacity: 0.9;
`;

/* BUTTON GROUP */
const ButtonGroup = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.small || '10px'};
  margin: ${({ theme }) => theme.spacing.large || '20px'} 0;
  flex-wrap: wrap;
  justify-content: center;
  width: 100%;
`;

/* CENTER CONTAINER - PERBAIKAN: Tambah width 100% */
const CenterContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 100%;
`;

/* SIDEBAR TOGGLE BUTTON */
const SidebarToggle = styled.button`
  position: fixed;
  top: 80px;
  left: 20px;
  z-index: 1000;
  padding: 8px 16px;
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius || '6px'};
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
    box-shadow: ${({ theme }) => theme.shadows.medium};
  }
`;

/* CARD DEMO CONTENT - BARU: Container untuk konten card */
const CardDemoContent = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

/* FOOTER PREVIEW WRAPPER - BARU: Wrapper khusus untuk footer */
const FooterPreviewWrapper = styled.div`
  width: 100%;
  max-width: 100%;
  display: flex;
  justify-content: center;
  margin: 0;
  padding: 0;
  
  & > * {
    width: 100% !important;
    max-width: 100% !important;
  }
`;

/* ========== MAIN COMPONENT ========== */

export default function Page() {
  // State management
  const [activeComponent, setActiveComponent] = useState('button');
  const [currentTheme, setCurrentTheme] = useState('light');
  const [showThemeIndicator, setShowThemeIndicator] = useState(true);
  const [showSidebar, setShowSidebar] = useState(true);

  // Header demo states
  const [headerVariant, setHeaderVariant] = useState('default');
  const [headerFixed, setHeaderFixed] = useState(false);
  const [logoUrl, setLogoUrl] = useState('https://upload.wikimedia.org/wikipedia/commons/3/31/YG_Entertainment_logo.png');
  const [logoAlt, setLogoAlt] = useState('Logo YG Entertainment');
  const [showBurger, setShowBurger] = useState(true);
  const [searchPlaceholder, setSearchPlaceholder] = useState('Search...');
  const [navItems, setNavItems] = useState('');

  // Fungsi untuk mengganti tema
  const handleThemeChange = () => {
    const themeKeys = Object.keys(themes);
    const currentIndex = themeKeys.indexOf(currentTheme);
    const nextIndex = (currentIndex + 1) % themeKeys.length;
    setCurrentTheme(themeKeys[nextIndex]);
  };

  // Fungsi untuk memilih tema tertentu
  const selectTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
    }
  };

  // Fungsi untuk handle logo click
  const handleLogoClick = () => {
    alert('Logo diklik!');
  };

  // Fungsi untuk handle search change
  const handleSearchChange = (value) => {
    console.log('Search value:', value);
  };

  // Fungsi untuk parse nav items
  const parseNavItems = () => {
    if (!navItems.trim()) {
      // Default nav items berdasarkan variant
      const defaultNav = {
        default: ['Home', 'Components', 'Docs', 'About'],
        color: ['Docs', 'Profile'],
        gradient: ['Login'],
        center: []
      };
      return defaultNav[headerVariant] || defaultNav.default;
    }
    return navItems.split(',').map(item => item.trim()).filter(item => item);
  };

  // Render konten berdasarkan komponen aktif
  const renderContent = () => {
    switch (activeComponent) {
      case 'button':
        return (
          <CenterContainer>
            <Title>Komponen Button</Title>

            <DemoSection style={{ width: '100%' }}>
              <Subtitle>Button Variants</Subtitle>
              <ButtonGroup>
                <Button variant="primary" size="medium" shape="default">
                  Primary Button
                </Button>

                <Button variant="secondary" size="medium" shape="default">
                  Secondary Button
                </Button>

                <Button variant="danger" size="medium" shape="default">
                  Danger Button
                </Button>

                <Button variant="outline" size="medium" shape="default">
                  Outline Button
                </Button>
              </ButtonGroup>

              <CodeBlock>{`
              <Button variant="primary" size="medium" shape="default">
                Primary Button
              </Button>

              <Button variant="secondary" size="medium" shape="default">
                Secondary Button
              </Button>

              <Button variant="danger" size="medium" shape="default">
                Danger Button
              </Button>

              <Button variant="outline" size="medium" shape="default">
                Outline Button
              </Button>
              `}</CodeBlock>
            </DemoSection>
          </CenterContainer>
        );

      case 'card':
        return (
          <CardDemoContainer>
            <Title>Komponen Card</Title>

            {/* Grid untuk 4 Card variant */}
            <CardGrid>
              {/* Card 1: Basic */}
              <DemoSection style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Subtitle>Basic Card</Subtitle>

                <SingleCardDemo>
                  <Card
                    title="Yang Hyun-Suk"
                    content="CEO YG"
                    variant="basic"
                    footerText="Basic Footer"
                />
                </SingleCardDemo>

                <CodeBlock style={{ width: '100%' }}>{`
              <Card
                  title="Yang Hyun-Suk"
                  content="CEO YG"
                  variant="basic"
                  footerText="Basic Footer"
              />
                `}</CodeBlock>
              </DemoSection>


              {/* Card 2: Featured */}
              <DemoSection style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Subtitle>Featured Card</Subtitle>

                <SingleCardDemo>
                  <Card
                    title="Login"
                    variant="featured"
                    style={{ width: '100%' }}
                  />
                </SingleCardDemo>

                <CodeBlock style={{ width: '100%' }}>{`
              <Card
                title="Login"
                variant="featured"
              />
                `}</CodeBlock>
              </DemoSection>


              {/* Card 3: Image */}
              <DemoSection style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Subtitle>Image Card</Subtitle>

                <SingleCardDemo>
                  <Card
                    title="YG U Soul"
                    content="Interior Gedung Entertainment Big 3 di Korea Selatan"
                    variant="image"
                    imageUrl="https://img.era.id/mHAIL0nV-JsK2GBVfNKEOxdSAj3AUgIvThE38LKX9cM/rs:fill:1280:720/g:sm/bG9jYWw6Ly8vcHVibGlzaGVycy8zODY5MS8yMDIwMDkyMzE1MDUtbWFpbi5qcGVn.jpg"
                    footerText="@ygofficial"
                    style={{ width: '100%' }}
                  />
                </SingleCardDemo>

                <CodeBlock style={{ width: '100%' }}>{`
              <Card
                title="YG U Soul"
                content="Interior Gedung Entertainment Big 3 di Korea Selatan"
                variant="image"
                imageUrl="https://img.era.id/mHAIL0nV-JsK2GBVfNKEOxdSAj3AUgIvThE38LKX9cM/rs:fill:1280:720/g:sm/bG9jYWw6Ly8vcHVibGlzaGVycy8zODY5MS8yMDIwMDkyMzE1MDUtbWFpbi5qcGVn.jpg"
                footerText="@ygofficial"
              />
                `}</CodeBlock>
              </DemoSection>


              {/* Card 4: Accent */}
              <DemoSection style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Subtitle>Product Card</Subtitle>

                <SingleCardDemo>
                  <Card
                    title="YG Lightstick"
                    content="Ada Yang Baru Nih Para YG Stan!!"
                    badgeText="NEW"
                    style={{ width: '100%' }}
                  />
                </SingleCardDemo>

                <CodeBlock style={{ width: '100%' }}>{`
              <Card
                title="YG Lightstick"
                content="Ada Yang Baru Nih Para YG Stan!!"
                badgeText="NEW"
              />
                `}</CodeBlock>
              </DemoSection>
            </CardGrid>

            {/* Demo Card dalam layout yang lebih besar */}
            <DemoSection style={{ width: '100%' }}>
              <Subtitle>🎯 Card Layout Example</Subtitle>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                gap: '24px',
                width: '100%',
                marginTop: '20px'
              }}>
                <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', textAlign: 'center' }}>
                  <h4>Basic Card</h4>
                  <p>Untuk konten sederhana</p>
                </div>
                <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', textAlign: 'center' }}>
                  <h4>Featured Card</h4>
                  <p>Untuk konten penting</p>
                </div>
                <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', textAlign: 'center' }}>
                  <h4>Image Card</h4>
                  <p>Untuk konten visual</p>
                </div>
                <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', textAlign: 'center' }}>
                  <h4>Accent Card</h4>
                  <p>Untuk highlight konten</p>
                </div>
              </div>
            </DemoSection>
          </CardDemoContainer>
        );

      case 'header':
  return (
    <CenterContainer>
      <Title>Komponen Header</Title>

      {/* Theme Controls untuk Header Demo */}
      <DemoSection style={{ textAlign: 'center', width: '100%' }}>
        <Subtitle>🎨 Theme Controls untuk Header Demo</Subtitle>
        <p>Tema aktif: <strong>{currentTheme.toUpperCase()}</strong></p>
        
        <ButtonGroup>
          <Button 
            variant={currentTheme === 'light' ? 'primary' : 'outline'}
            onClick={() => selectTheme('light')}
          >
            ☀️ Light Theme
          </Button>
          <Button 
            variant={currentTheme === 'dark' ? 'primary' : 'outline'}
            onClick={() => selectTheme('dark')}
          >
            🌙 Dark Theme
          </Button>
          <Button 
            variant={currentTheme === 'colorful' ? 'primary' : 'outline'}
            onClick={() => selectTheme('colorful')}
          >
            🌈 Colorful Theme
          </Button>
          <Button 
            variant="outline"
            onClick={handleThemeChange}
          >
            🔄 Next Theme
          </Button>
        </ButtonGroup>
        
        <div style={{ marginTop: '16px', fontSize: '14px', opacity: 0.8 }}>
          <p>Semua header di bawah akan menyesuaikan dengan tema yang aktif</p>
          <p><strong>Primary Color:</strong> {themes[currentTheme].colors.primary}</p>
          <p><strong>Background:</strong> {themes[currentTheme].colors.background}</p>
        </div>
      </DemoSection>

      <DemoSection>
        <Subtitle>1. Header Default</Subtitle>
        <ComponentPreview>
          <Header 
            variant="default"
            currentTheme={currentTheme}
            onThemeChange={handleThemeChange}
            logoSrc="https://upload.wikimedia.org/wikipedia/commons/3/31/YG_Entertainment_logo.png"
            logoAlt="YG Logo"
          />
          <p style={{ marginTop: '16px', fontSize: '14px', color: 'inherit', opacity: 0.8 }}>
            Header dengan navigasi default di kanan + Theme Switcher
          </p>
        </ComponentPreview>
        <CodeBlock>{`
      <Header 
        variant="default"
        currentTheme="${currentTheme}"
        onThemeChange={handleThemeChange}
        logoSrc="https://upload.wikimedia.org/wikipedia/commons/3/31/YG_Entertainment_logo.png"
        logoAlt="YG Logo"
      />
      // Header default dengan navigasi dan theme switcher
        `}</CodeBlock>
      </DemoSection>

      <DemoSection>
        <Subtitle>2. Header Center Variant</Subtitle>
        <ComponentPreview>
          <Header 
            variant="center"
            logoSrc="https://upload.wikimedia.org/wikipedia/commons/3/31/YG_Entertainment_logo.png"
            logoAlt="YG Logo"
          />
          <p style={{ marginTop: '16px', fontSize: '14px', color: 'inherit', opacity: 0.8 }}>
            Header dengan logo di tengah (theme switcher tersembunyi)
          </p>
        </ComponentPreview>
        <CodeBlock>{`
      <Header 
        variant="center"
        logoSrc="https://upload.wikimedia.org/wikipedia/commons/3/31/YG_Entertainment_logo.png"
        logoAlt="YG Logo"
      />
      // Header dengan logo di tengah
        `}</CodeBlock>
      </DemoSection>

      <DemoSection>
        <Subtitle>3. Header Color Variant (dengan Search Bar)</Subtitle>
        <ComponentPreview>
          <Header 
            variant="color"
            currentTheme={currentTheme}
            onThemeChange={handleThemeChange}
            logoSrc="https://upload.wikimedia.org/wikipedia/commons/3/31/YG_Entertainment_logo.png"
            logoAlt="YG Logo"
            searchPlaceholder="Search..."
          />
          <p style={{ marginTop: '16px', fontSize: '14px', color: 'inherit', opacity: 0.8 }}>
            Header dengan search bar di tengah + Theme Switcher
          </p>
        </ComponentPreview>
        <CodeBlock>{`
      <Header 
        variant="color"
        currentTheme="${currentTheme}"
        onThemeChange={handleThemeChange}
        logoSrc="https://upload.wikimedia.org/wikipedia/commons/3/31/YG_Entertainment_logo.png"
        logoAlt="YG Logo"
        searchPlaceholder="Search..."
      />
      // Header dengan search bar di tengah
        `}</CodeBlock>
      </DemoSection>

      <DemoSection>
        <Subtitle>4. Header Gradient Variant (dengan Burger Menu)</Subtitle>
        <ComponentPreview>
          <Header 
            variant="gradient"
            currentTheme={currentTheme}
            onThemeChange={handleThemeChange}
            logoSrc="https://upload.wikimedia.org/wikipedia/commons/3/31/YG_Entertainment_logo.png"
            logoAlt="YG Logo"
            showBurger={true}
          />
          <p style={{ marginTop: '16px', fontSize: '14px', color: 'inherit', opacity: 0.8 }}>
            Header dengan gradient background dan burger menu + Theme Switcher
          </p>
        </ComponentPreview>
        <CodeBlock>{`
      <Header 
        variant="gradient"
        currentTheme="${currentTheme}"
        onThemeChange={handleThemeChange}
        logoSrc="https://upload.wikimedia.org/wikipedia/commons/3/31/YG_Entertainment_logo.png"
        logoAlt="YG Logo"
        showBurger={true}
      />
      // Header dengan gradient background dan burger menu
        `}</CodeBlock>
      </DemoSection>

      {/* Theme Preview untuk Header */}
      <DemoSection>
        <Subtitle>🎭 Preview Tema untuk Header</Subtitle>
        <ThemePreview>
          {Object.keys(themes).map((themeName) => (
            <ThemeBox
              key={themeName}
              data-theme={themeName}
              data-active={currentTheme === themeName}
              onClick={() => selectTheme(themeName)}
            >
              <ThemeName>{themeName.toUpperCase()}</ThemeName>
              <div style={{
                width: '100%',
                height: '40px',
                backgroundColor: themes[themeName].colors.primary,
                borderRadius: '6px',
                margin: '10px 0',
              }} />
              <div style={{
                width: '100%',
                height: '20px',
                backgroundColor: themes[themeName].colors.headerBg || themes[themeName].colors.background,
                borderRadius: '4px',
                margin: '5px 0',
                border: `1px solid ${themes[themeName].colors.border}`
              }} />
              <ThemeInfo><strong>Primary:</strong> {themes[themeName].colors.primary}</ThemeInfo>
            </ThemeBox>
          ))}
        </ThemePreview>
        
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <p style={{ fontSize: '14px', opacity: 0.8 }}>
            <strong>💡 Tips:</strong> Semua Header di atas menggunakan tema <strong>{currentTheme}</strong>
          </p>
          <p style={{ fontSize: '12px', opacity: 0.6, marginTop: '8px' }}>
            Header "Default", "Color", dan "Gradient" memiliki tombol theme switcher di kanan atas
          </p>
        </div>
      </DemoSection>
    </CenterContainer>
  );

      case 'sidebar':
        return (
          <CenterContainer>
            <Title>Komponen Sidebar</Title>

            <DemoSection style={{ width: '100%' }}>
              <Subtitle>1. Sidebar Default</Subtitle>
              <div style={{ 
                display: 'flex', 
                width: '100%', 
                maxWidth: '100%',
                margin: '0 auto'
              }}>
                <Sidebar 
                  setActiveComponent={(key) => console.log('Active Component:', key)} 
                />
                <div style={{ flex: 1, padding: '40px', textAlign: 'center', width: '100%' }}>
                  <p>Sidebar default dengan navigasi lengkap</p>
                  <p style={{ fontSize: '14px', opacity: 0.7, marginTop: '10px' }}>
                    Konten utama aplikasi akan ditempatkan di sini
                  </p>
                </div>
              </div>
              <CodeBlock>{`
      <Sidebar 
        setActiveComponent={(key) => console.log('Active Component:', key)} 
      />
      // Sidebar default dengan navigasi lengkap
              `}</CodeBlock>
            </DemoSection>

            <DemoSection style={{ width: '100%' }}>
              <Subtitle>2. Sidebar Compact (Ikon Only)</Subtitle>
              <div style={{ 
                display: 'flex', 
                width: '100%', 
                maxWidth: '100%',
                margin: '0 auto'
              }}>
                <Sidebar variant="compact" />
                <div style={{ flex: 1, padding: '40px', textAlign: 'center', width: '100%' }}>
                  <p>Sidebar versi ringkas hanya menampilkan ikon</p>
                  <p style={{ fontSize: '14px', opacity: 0.7, marginTop: '10px' }}>
                    Ideal untuk tampilan mobile atau space terbatas
                  </p>
                </div>
              </div>
              <CodeBlock>{`
      <Sidebar variant="compact" />
      // Sidebar versi ringkas (ikon only)
              `}</CodeBlock>
            </DemoSection>

            <DemoSection style={{ width: '100%' }}>
              <Subtitle>3. Sidebar Grouped</Subtitle>
              <div style={{ 
                display: 'flex', 
                width: '100%', 
                maxWidth: '100%',
                margin: '0 auto'
              }}>
                <Sidebar 
                  variant="grouped" 
                  groups={[
                    { title: 'UI Components', items: ['Button', 'Card'] },
                    { title: 'Layout', items: ['Header', 'Footer'] },
                  ]}
                />
                <div style={{ flex: 1, padding: '40px', textAlign: 'center', width: '100%' }}>
                  <p>Sidebar dengan pengelompokan menu</p>
                  <p style={{ fontSize: '14px', opacity: 0.7, marginTop: '10px' }}>
                    Menu dikelompokkan berdasarkan kategori
                  </p>
                </div>
              </div>
              <CodeBlock>{`
      <Sidebar 
        variant="grouped" 
        groups={[
          { title: 'UI Components', items: ['Button', 'Card'] },
          { title: 'Layout', items: ['Header', 'Footer'] },
        ]}
      />
      // Sidebar dengan pengelompokan menu
              `}</CodeBlock>
            </DemoSection>

            <DemoSection style={{ width: '100%' }}>
              <Subtitle>4. Sidebar Collapsible</Subtitle>
              <div style={{ 
                display: 'flex', 
                width: '100%', 
                maxWidth: '100%',
                margin: '0 auto'
              }}>
                <Sidebar 
                  variant="collapsible"
                  items={[
                    { label: 'Button', key: 'button' },
                    { label: 'Card', key: 'card' },
                    { label: 'Header', key: 'header' },
                  ]}
                  setActiveComponent={(key) => console.log('Selected Component:', key)}
                />
                <div style={{ flex: 1, padding: '40px', textAlign: 'center', width: '100%' }}>
                  <p>Sidebar dapat dibuka & ditutup</p>
                  <p style={{ fontSize: '14px', opacity: 0.7, marginTop: '10px' }}>
                    Klik ikon hamburger untuk toggle sidebar
                  </p>
                </div>
              </div>
              <CodeBlock>{`
      <Sidebar 
        variant="collapsible"
        items={[
          { label: 'Button', key: 'button' },
          { label: 'Card', key: 'card' },
          { label: 'Header', key: 'header' },
        ]}
        setActiveComponent={(key) => console.log('Selected Component:', key)}
      />
      // Sidebar dapat dibuka & ditutup
              `}</CodeBlock>
            </DemoSection>
          </CenterContainer>
        );

      case 'footer':
        return (
          <FooterDemoContainer>
            <Title>👣 Komponen Footer</Title>
            <Subtitle>
              4 Variant Footer dengan theming berbeda
            </Subtitle>

              {/* 1. Footer Default */}
              <DemoSection style={{ width: '100%' }}>
                <Subtitle>1. Footer Default</Subtitle>
                <FullWidthComponentPreview>
                  <FooterPreviewWrapper>
                    <Footer 
                      variant="default"
                      brandName="Design System"
                      description={(
                        <>
                          UTS Ganjil 2025/2026 <br />
                          Mata Kuliah Design System
                        </>
                      )}
                      year={2025}
                      links={['Button', 'Card', 'Header', 'Sidebar']}
                      socials={['Instagram', 'Facebook', 'Telegram']}
                    />
                  </FooterPreviewWrapper>
                  <div style={{ marginTop: '20px', textAlign: 'center', width: '100%' }}>
                    <p style={{ fontSize: '14px', opacity: 0.8 }}>
                      Footer default dengan informasi lengkap
                    </p>
                  </div>
                </FullWidthComponentPreview>
                <CodeBlock>{`
        <Footer />
        // Footer default dengan informasi lengkap
                `}</CodeBlock>
              </DemoSection>

              {/* 2. Footer Simple */}
              <DemoSection style={{ width: '100%' }}>
                <Subtitle>2. Footer Simple</Subtitle>
                <FullWidthComponentPreview>
                  <FooterPreviewWrapper>
                    <Footer variant="simple" brandName="Design System" year={2025} />
                  </FooterPreviewWrapper>
                  <div style={{ marginTop: '20px', textAlign: 'center', width: '100%' }}>
                    <p style={{ fontSize: '14px', opacity: 0.8 }}>
                      Footer singkat & minimal
                    </p>
                  </div>
                </FullWidthComponentPreview>
                <CodeBlock>{`
        <Footer variant="simple" />
        // Footer singkat & minimal
                `}</CodeBlock>
              </DemoSection>

              {/* 3. Footer Social */}
              <DemoSection style={{ width: '100%' }}>
                <Subtitle>3. Footer Social</Subtitle>
                <FullWidthComponentPreview>
                  <FooterPreviewWrapper>
                    <Footer variant="social" brandName="Design System" socials={['Instagram','Facebook','Telegram']} />
                  </FooterPreviewWrapper>
                  <div style={{ marginTop: '20px', textAlign: 'center', width: '100%' }}>
                    <p style={{ fontSize: '14px', opacity: 0.8 }}>
                      Footer dengan akun media sosial
                    </p>
                  </div>
                </FullWidthComponentPreview>
                <CodeBlock>{`
        <Footer variant="social" />
        // Footer dengan akun media sosial
                `}</CodeBlock>
              </DemoSection>

              {/* 4. Footer Dark Split */}
              <DemoSection style={{ width: '100%' }}>
                <Subtitle>4. Footer Dark Split</Subtitle>
                <FullWidthComponentPreview>
                  <FooterPreviewWrapper>
                    <Footer variant="darkSplit" brandName="Design System" />
                  </FooterPreviewWrapper>
                  <div style={{ marginTop: '20px', textAlign: 'center', width: '100%' }}>
                    <p style={{ fontSize: '14px', opacity: 0.8 }}>
                      Footer corporate dengan layout kiri–kanan
                    </p>
                  </div>
                </FullWidthComponentPreview>
                <CodeBlock>{`
        <Footer variant="darkSplit" />
        // Footer corporate dengan layout kiri–kanan
                `}</CodeBlock>
              </DemoSection>

            {/* Footer Comparison */}
            <DemoSection style={{ width: '100%' }}>
              <Subtitle>📊 Perbandingan Footer Variants</Subtitle>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '20px',
                marginTop: '20px'
              }}>
                <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', textAlign: 'center' }}>
                  <h4>Default</h4>
                  <p style={{ fontSize: '14px' }}>Full informasi</p>
                </div>
                <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', textAlign: 'center' }}>
                  <h4>Simple</h4>
                  <p style={{ fontSize: '14px' }}>Minimalis</p>
                </div>
                <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', textAlign: 'center' }}>
                  <h4>Social</h4>
                  <p style={{ fontSize: '14px' }}>Media sosial</p>
                </div>
                <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', textAlign: 'center' }}>
                  <h4>Dark Split</h4>
                  <p style={{ fontSize: '14px' }}>Corporate style</p>
                </div>
              </div>
            </DemoSection>
          </FooterDemoContainer>
        );

      case 'theming':
        return (
          <CenterContainer>
            <Title>🎨 Theming System</Title>
            <Subtitle>
              Implementasi Theme Provider dengan Styled Components
            </Subtitle>

            <DemoSection style={{ width: '100%' }}>
              <Subtitle>🎭 Preview Semua Tema</Subtitle>
              <ThemePreview>
                {Object.keys(themes).map((themeName) => (
                  <ThemeBox
                    key={themeName}
                    data-theme={themeName}
                    data-active={currentTheme === themeName}
                    onClick={() => selectTheme(themeName)}
                  >
                    <ThemeName>{themeName.toUpperCase()}</ThemeName>
                    <div style={{
                      width: '100%',
                      height: '60px',
                      backgroundColor: themes[themeName].colors.primary,
                      borderRadius: '8px',
                      margin: '10px 0',
                      border: `1px solid ${themes[themeName].colors.border}`
                    }} />
                    <ThemeInfo><strong>Primary:</strong> {themes[themeName].colors.primary}</ThemeInfo>
                    <ThemeInfo><strong>Background:</strong> {themes[themeName].colors.background}</ThemeInfo>
                  </ThemeBox>
                ))}
              </ThemePreview>
            </DemoSection>
          </CenterContainer>
        );

      default:
        return (
          <CenterContainer>
            <DemoSection style={{ textAlign: 'center', width: '100%' }}>
              <Title>🌟 Selamat Datang di Design System</Title>
              <Subtitle>
                Sistem design dengan theming lengkap dan 4 variant untuk setiap komponen
              </Subtitle>
              
              <div style={{ marginTop: '32px', lineHeight: '1.8' }}>
                <p><strong>🎯 Komponen yang Tersedia:</strong></p>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '16px',
                  marginTop: '20px',
                  width: '100%'
                }}>
                  <div style={{ padding: '20px', backgroundColor: 'rgba(0,0,0,0.05)', borderRadius: '8px' }}>
                    <h4>Button</h4>
                    <p style={{ fontSize: '14px' }}>4 variant styling</p>
                  </div>
                  <div style={{ padding: '20px', backgroundColor: 'rgba(0,0,0,0.05)', borderRadius: '8px' }}>
                    <h4>Card</h4>
                    <p style={{ fontSize: '14px' }}>4 variant layout</p>
                  </div>
                  <div style={{ padding: '20px', backgroundColor: 'rgba(0,0,0,0.05)', borderRadius: '8px' }}>
                    <h4>Header</h4>
                    <p style={{ fontSize: '14px' }}>Props interaktif + 4 variant</p>
                  </div>
                  <div style={{ padding: '20px', backgroundColor: 'rgba(0,0,0,0.05)', borderRadius: '8px' }}>
                    <h4>Sidebar</h4>
                    <p style={{ fontSize: '14px' }}>4 variant sidebar</p>
                  </div>
                  <div style={{ padding: '20px', backgroundColor: 'rgba(0,0,0,0.05)', borderRadius: '8px' }}>
                    <h4>Footer</h4>
                    <p style={{ fontSize: '14px' }}>4 variant footer</p>
                  </div>
                </div>
              </div>

              <ButtonGroup>
                <Button 
                  variant="primary" 
                  onClick={() => setActiveComponent('header')}
                  style={{ marginTop: '30px' }}
                >
                  🔝 Coba Header Demo
                </Button>
                <Button 
                  variant="outline" 
                  onClick={handleThemeChange}
                  style={{ marginTop: '30px' }}
                >
                  🎨 Ganti Tema
                </Button>
              </ButtonGroup>
            </DemoSection>
          </CenterContainer>
        );
    }
  };

  return (
    <ThemeProvider theme={themes[currentTheme]}>
      <>
        {/* HEADER UTAMA */}
        <Header 
          fixed 
          currentTheme={currentTheme}
          onThemeChange={handleThemeChange}
        />
        
        {/* SIDEBAR TOGGLE BUTTON */}
        <SidebarToggle onClick={() => setShowSidebar(!showSidebar)}>
          {showSidebar ? '⬅️ Sembunyikan Sidebar' : '➡️ Tampilkan Sidebar'}
        </SidebarToggle>
        
        {/* THEME INDICATOR */}
        {showThemeIndicator && (
          <ThemeIndicator 
            onClick={() => setShowThemeIndicator(false)}
            title="Klik untuk menyembunyikan"
          >
            🎨 TEMA: {currentTheme.toUpperCase()}
          </ThemeIndicator>
        )}
        
        {/* MAIN CONTENT */}
        <PageWrapper>
          <Layout>
            {/* SIDEBAR (Conditional) */}
            {showSidebar && (
              <Sidebar 
                fixed 
                setActiveComponent={setActiveComponent}
                currentTheme={currentTheme}
                onThemeChange={handleThemeChange}
                activeComponent={activeComponent}
              />
            )}
            
            {/* MAIN AREA */}
            <Main>
              {renderContent()}
              
              {/* THEME CONTROLS */}
              <DemoSection style={{ textAlign: 'center', width: '100%' }}>
                <Subtitle>🎛️ Theme Controls</Subtitle>
                <p>Ubah tema aplikasi:</p>
                
                <ButtonGroup>
                  <Button 
                    variant={currentTheme === 'light' ? 'primary' : 'outline'}
                    onClick={() => selectTheme('light')}
                  >
                    ☀️ Light
                  </Button>
                  <Button 
                    variant={currentTheme === 'dark' ? 'primary' : 'outline'}
                    onClick={() => selectTheme('dark')}
                  >
                    🌙 Dark
                  </Button>
                  <Button 
                    variant={currentTheme === 'colorful' ? 'primary' : 'outline'}
                    onClick={() => selectTheme('colorful')}
                  >
                    🌈 Colorful
                  </Button>
                </ButtonGroup>

                <div style={{ marginTop: '20px', fontSize: '14px', opacity: 0.8 }}>
                  <strong>💡 Tips:</strong> Semua demo di atas menampilkan komponen dengan tema <strong>{currentTheme}</strong> yang sedang aktif.
                </div>
              </DemoSection>
            </Main>
          </Layout>
          
          {/* FOOTER */}
          <Footer variant="social" />
        </PageWrapper>
      </>
    </ThemeProvider>
  );
}