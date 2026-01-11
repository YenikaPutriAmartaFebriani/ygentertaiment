'use client';

import styled, { css } from 'styled-components';
import { useTheme } from 'styled-components';
import PropTypes from 'prop-types';

/* ================= CONTAINER ================= */
const HeaderContainer = styled.header`
  height: 72px;
  width: 100%;
  display: flex;
  align-items: center;
  padding: 0 24px;
  transition: all 0.3s ease;
  box-sizing: border-box;
  overflow: hidden;

  ${({ theme, $variant }) => {
    const shadow = theme.shadows?.small || '0 2px 6px rgba(0, 0, 0, 0.08)';
    
    switch ($variant) {
      case 'center':
        return css`
          justify-content: center;
          background-color: ${theme.colors.headerBg};
          color: ${theme.colors.headerText};
          box-shadow: ${shadow};
        `;
      case 'color':
        return css`
          justify-content: space-between;
          background-color: ${theme.colors.primary};
          color: ${theme.colors.headerText};
          box-shadow: ${shadow};
        `;
      case 'gradient':
        return css`
          justify-content: space-between;
          background: ${theme.colors.gradient};
          color: ${theme.colors.headerText};
          box-shadow: ${shadow};
        `;
      default:
        return css`
          justify-content: space-between;
          background-color: ${theme.colors.headerBg};
          color: ${theme.colors.headerText};
          box-shadow: ${shadow};
        `;
    }
  }}
`;

/* ================= LAYOUT ================= */
const Left = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.medium || '16px'};
`;

const Center = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.medium || '16px'};
`;

/* ================= LOGO ================= */
const LogoImage = styled.img`
  height: 36px;
  width: auto;
  object-fit: contain;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

/* ================= NAV ================= */
const Nav = styled.nav`
  display: flex;
  gap: ${({ theme }) => theme.spacing.large || '20px'};
`;

const NavItem = styled.a`
  font-size: 14px;
  cursor: pointer;
  opacity: 0.85;
  transition: all 0.2s ease;
  color: currentColor;

  &:hover {
    opacity: 1;
    text-decoration: underline;
    color: ${({ theme }) => theme.colors.hover || '#ffffff'};
  }
`;

/* ================= SEARCH ================= */
const SearchInput = styled.input`
  width: 260px;
  padding: ${({ theme }) => theme.spacing.small || '8px'}
           ${({ theme }) => theme.spacing.medium || '12px'};
  border-radius: ${({ theme }) => theme.borderRadius || '6px'};
  border: 1px solid ${({ theme }) => theme.colors.border};
  outline: none;
  font-size: 14px;
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary}20;
  }
`;

/* ================= BURGER ================= */
const Burger = styled.div`
  width: 22px;
  height: 2px;
  background-color: currentColor;
  position: relative;

  &::before,
  &::after {
    content: '';
    position: absolute;
    width: 22px;
    height: 2px;
    background-color: currentColor;
    left: 0;
  }

  &::before {
    top: -7px;
  }

  &::after {
    top: 7px;
  }
`;

/* ================= THEME SWITCHER ================= */
const ThemeSwitcher = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.borderRadius || '6px'};
  background-color: ${({ theme }) => theme.colors.background}20;
  border: 1px solid ${({ theme }) => theme.colors.border}50;
`;

const ThemeLabel = styled.span`
  font-size: 12px;
  font-weight: 500;
`;

/* ================= COMPONENT ================= */
export default function Header({
  variant = 'default',
  fixed = false,
  logoSrc = 'https://upload.wikimedia.org/wikipedia/commons/3/31/YG_Entertainment_logo.png',
  logoAlt = 'Logo',
  navItems,
  searchPlaceholder = 'Search...',
  onLogoClick = () => {},
  onSearchChange = () => {},
  showBurger = true,
  currentTheme = 'light',
  onThemeChange = () => {},
}) {
  const theme = useTheme();

  const defaultNav = {
    default: ['Home', 'Components', 'Docs', 'About'],
    color: ['Docs', 'Profile'],
    gradient: ['Login'],
  };

  const menus = navItems ?? defaultNav[variant] ?? [];

  return (
    <HeaderContainer
      $variant={variant}
      style={
        fixed
          ? { position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000 }
          : {}
      }
    >
      {variant === 'center' && (
        <LogoImage src={logoSrc} alt={logoAlt} onClick={onLogoClick} />
      )}

      {variant === 'default' && (
        <>
          <Left>
            <LogoImage src={logoSrc} alt={logoAlt} onClick={onLogoClick} />
          </Left>
          <Right>
            <ThemeSwitcher onClick={onThemeChange}>
              <ThemeLabel>{currentTheme.toUpperCase()}</ThemeLabel>
            </ThemeSwitcher>
            <Nav>
              {menus.map((item, i) => (
                <NavItem key={i}>{item}</NavItem>
              ))}
            </Nav>
          </Right>
        </>
      )}

      {variant === 'color' && (
        <>
          <Left>
            <LogoImage src={logoSrc} alt={logoAlt} onClick={onLogoClick} />
          </Left>
          <Center>
            <SearchInput
              placeholder={searchPlaceholder}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </Center>
          <Right>
            <ThemeSwitcher onClick={onThemeChange}>
              <ThemeLabel>{currentTheme.toUpperCase()}</ThemeLabel>
            </ThemeSwitcher>
            <Nav>
              {menus.map((item, i) => (
                <NavItem key={i}>{item}</NavItem>
              ))}
            </Nav>
          </Right>
        </>
      )}

      {variant === 'gradient' && (
        <>
          <Left>
            {showBurger && <Burger />}
            <LogoImage src={logoSrc} alt={logoAlt} onClick={onLogoClick} />
          </Left>
          <Right>
            <ThemeSwitcher onClick={onThemeChange}>
              <ThemeLabel>{currentTheme.toUpperCase()}</ThemeLabel>
            </ThemeSwitcher>
            <Nav>
              {menus.map((item, i) => (
                <NavItem key={i}>{item}</NavItem>
              ))}
            </Nav>
          </Right>
        </>
      )}
    </HeaderContainer>
  );
}

/* ================= PROPS VALIDATION ================= */
Header.propTypes = {
  variant: PropTypes.oneOf(['default', 'center', 'color', 'gradient']),
  fixed: PropTypes.bool,
  logoSrc: PropTypes.string,
  logoAlt: PropTypes.string,
  navItems: PropTypes.arrayOf(PropTypes.string),
  searchPlaceholder: PropTypes.string,
  onLogoClick: PropTypes.func,
  onSearchChange: PropTypes.func,
  showBurger: PropTypes.bool,
  currentTheme: PropTypes.oneOf(['light', 'dark']),
  onThemeChange: PropTypes.func,
};