'use client';

import styled, { css } from 'styled-components';

/* ================= CONTAINER ================= */
const HeaderContainer = styled.header`
  height: 72px;
  width: 100%;
  display: flex;
  align-items: center;
  padding: 0 24px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);

  ${({ $variant }) => {
    switch ($variant) {
      case 'center':
        return css`
          justify-content: center;
          background-color: #ffffff;
        `;
      case 'color':
        return css`
          justify-content: space-between;
          background-color: #758cbeff;
          color: #ffffff;
        `;
      case 'gradient':
        return css`
          justify-content: space-between;
          background: linear-gradient(135deg, #758cbeff, #58436dff);
          color: #ffffff;
        `;
      default:
        return css`
          justify-content: space-between;
          background-color: #ffffff;
        `;
    }
  }}
`;

/* ================= LAYOUT ================= */
const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const Center = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

/* ================= LOGO IMAGE ================= */
const LogoImage = styled.img`
  height: 36px;
  width: auto;
  object-fit: contain;
  cursor: pointer;
`;

/* ================= NAV ================= */
const Nav = styled.nav`
  display: flex;
  gap: 20px;
`;

const NavItem = styled.a`
  font-size: 14px;
  cursor: pointer;
  opacity: 0.85;

  &:hover {
    opacity: 1;
    text-decoration: underline;
  }
`;

const SearchInput = styled.input`
  width: 260px;
  padding: 8px 12px;
  border-radius: 6px;
  border: none;
  outline: none;
  font-size: 14px;
`;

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

/* ================= COMPONENT ================= */
export default function Header({
  variant = 'default',
  fixed = false,

  /* ===== NEW PROPS ===== */
  logoSrc = 'https://upload.wikimedia.org/wikipedia/commons/3/31/YG_Entertainment_logo.png',
  logoAlt = 'Logo',
  navItems,
  searchPlaceholder = 'Search...',
  onLogoClick = () => {},
  onSearchChange = () => {},
  showBurger = true,
}) {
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
          ? {
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              zIndex: 1000,
            }
          : {}
      }
    >
      {/* CENTER VARIANT */}
      {variant === 'center' && (
        <LogoImage
          src={logoSrc}
          alt={logoAlt}
          onClick={onLogoClick}
        />
      )}

      {/* DEFAULT */}
      {variant === 'default' && (
        <>
          <Left>
            <LogoImage
              src={logoSrc}
              alt={logoAlt}
              onClick={onLogoClick}
            />
          </Left>
          <Right>
            <Nav>
              {menus.map((item, index) => (
                <NavItem key={index}>{item}</NavItem>
              ))}
            </Nav>
          </Right>
        </>
      )}

      {/* COLOR → SEARCH BAR */}
      {variant === 'color' && (
        <>
          <Left>
            <LogoImage
              src={logoSrc}
              alt={logoAlt}
              onClick={onLogoClick}
            />
          </Left>

          <Center>
            <SearchInput
              placeholder={searchPlaceholder}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </Center>

          <Right>
            <Nav>
              {menus.map((item, index) => (
                <NavItem key={index}>{item}</NavItem>
              ))}
            </Nav>
          </Right>
        </>
      )}

      {/* GRADIENT → BURGER MENU */}
      {variant === 'gradient' && (
        <>
          <Left>
            {showBurger && <Burger />}
            <LogoImage
              src={logoSrc}
              alt={logoAlt}
              onClick={onLogoClick}
            />
          </Left>

          <Right>
            <Nav>
              {menus.map((item, index) => (
                <NavItem key={index}>{item}</NavItem>
              ))}
            </Nav>
          </Right>
        </>
      )}
    </HeaderContainer>
  );
}