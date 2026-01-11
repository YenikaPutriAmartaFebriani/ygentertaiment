'use client';

import styled from 'styled-components';
import { useState } from 'react';
import PropTypes from 'prop-types';

/* ================= CONTAINER ================= */
const SidebarContainer = styled.aside`
  width: ${({ $compact }) => ($compact ? '80px' : '240px')};
  background-color: #1f2937;
  color: white;
  padding: 20px;
  transition: width 0.3s ease;
`;

/* ================= TITLE ================= */
const Title = styled.h2`
  font-size: 18px;
  margin-bottom: 20px;
  display: ${({ $compact }) => ($compact ? 'none' : 'block')};
`;

const SectionTitle = styled.h3`
  font-size: 12px;
  text-transform: uppercase;
  color: #9ca3af;
  margin: 16px 0 8px;
`;

/* ================= NAV ================= */
const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const NavButton = styled.button`
  background: none;
  border: none;
  color: white;
  padding: 10px;
  text-align: left;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background-color: #374151;
  }
`;

const ToggleButton = styled.button`
  background-color: #374151;
  border: none;
  color: white;
  padding: 8px;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 16px;
`;

/* ================= COMPONENT ================= */
export default function Sidebar({
  variant = 'default',
  title = 'Components',

  /* PROPS */
  items,
  groups,
  onSelect,
  setActiveComponent,
}) {
  const [collapsed, setCollapsed] = useState(false);

  const handleSelect = (key) => {
    if (onSelect) onSelect(key);
    if (setActiveComponent) setActiveComponent(key);
  };

  const defaultItems = [
    { label: 'Button', key: 'button' },
    { label: 'Card', key: 'card' },
    { label: 'Header', key: 'header' },
    { label: 'Sidebar', key: 'sidebar' },
    { label: 'Footer', key: 'footer' },
  ];

  const defaultGroups = [
    {
      title: 'UI Components',
      items: ['Button', 'Card'],
    },
    {
      title: 'Layout',
      items: ['Header', 'Footer'],
    },
  ];

  /* ================= VARIANT: COMPACT ================= */
  if (variant === 'compact') {
    return (
      <SidebarContainer $compact>
        <Nav>
          <NavButton>🏠</NavButton>
          <NavButton>📦</NavButton>
          <NavButton>⚙️</NavButton>
        </Nav>
      </SidebarContainer>
    );
  }

  /* ================= VARIANT: GROUPED ================= */
  if (variant === 'grouped') {
    const groupedData = groups ?? defaultGroups;

    return (
      <SidebarContainer>
        <Title>{title}</Title>

        {groupedData.map((group, index) => (
          <div key={index}>
            <SectionTitle>{group.title}</SectionTitle>
            <Nav>
              {group.items.map((item, i) => (
                <NavButton key={i}>{item}</NavButton>
              ))}
            </Nav>
          </div>
        ))}
      </SidebarContainer>
    );
  }

  /* ================= VARIANT: COLLAPSIBLE ================= */
  if (variant === 'collapsible') {
    return (
      <SidebarContainer $compact={collapsed}>
        <ToggleButton onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? '➡️' : '⬅️'}
        </ToggleButton>

        <Title $compact={collapsed}>{title}</Title>
        <Nav>
          {(items ?? defaultItems).map((item, index) => (
            <NavButton key={index} onClick={() => handleSelect(item.key)}>
              {item.label}
            </NavButton>
          ))}
        </Nav>
      </SidebarContainer>
    );
  }

  /* ================= DEFAULT ================= */
  return (
    <SidebarContainer>
      <Title>{title}</Title>
      <Nav>
        {(items ?? defaultItems).map((item, index) => (
          <NavButton key={index} onClick={() => handleSelect(item.key)}>
            {item.label}
          </NavButton>
        ))}
      </Nav>
    </SidebarContainer>
  );
}

/* ================= PROPS VALIDATION ================= */
Sidebar.propTypes = {
  variant: PropTypes.oneOf(['default', 'compact', 'grouped', 'collapsible']),
  title: PropTypes.string,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      key: PropTypes.string.isRequired,
    })
  ),
  groups: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      items: PropTypes.arrayOf(PropTypes.string).isRequired,
    })
  ),
  onSelect: PropTypes.func,
  setActiveComponent: PropTypes.func,
};