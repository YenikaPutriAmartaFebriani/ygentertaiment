'use client';

import styled from 'styled-components';
import PropTypes from 'prop-types';

const StyledButton = styled.button`
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  font-weight: 600;
  border: none;
  border-radius: ${({ $shape }) =>
    $shape === 'rounded' ? '50px' :
    $shape === 'square' ? '4px' :
    '8px'};
  cursor: pointer;
  transition: all 0.25s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  /* Size variants */
  ${({ $size }) => {
    switch ($size) {
      case 'small':
        return `
          padding: 8px 16px;
          font-size: 14px;
          min-height: 36px;
        `;
      case 'large':
        return `
          padding: 16px 32px;
          font-size: 18px;
          min-height: 56px;
        `;
      case 'medium':
      default:
        return `
          padding: 12px 24px;
          font-size: 16px;
          min-height: 48px;
        `;
    }
  }}

  /* Color variants */
  ${({ $variant }) => {
    switch ($variant) {
      case 'primary':
        return `
          background: linear-gradient(135deg, #4361ee, #3a56d4);
          color: white;
          box-shadow: 0 4px 6px rgba(67, 97, 238, 0.3);

          &:hover:not(:disabled) {
            transform: translateY(-3px);
            box-shadow: 0 6px 12px rgba(67, 97, 238, 0.4);
          }
        `;
      case 'secondary':
        return `
          background-color: #7209b7;
          color: white;
          box-shadow: 0 4px 6px rgba(114, 9, 183, 0.3);

          &:hover:not(:disabled) {
            background-color: #5a08a1;
            transform: translateY(-3px);
            box-shadow: 0 6px 12px rgba(114, 9, 183, 0.4);
          }
        `;
      case 'outline':
        return `
          background-color: transparent;
          color: #4361ee;
          border: 2px solid #4361ee;

          &:hover:not(:disabled) {
            background-color: rgba(67, 97, 238, 0.1);
            transform: translateY(-3px);
            box-shadow: 0 4px 8px rgba(67, 97, 238, 0.2);
          }
        `;
      case 'danger':
        return `
          background-color: #f72585;
          color: white;
          box-shadow: 0 4px 6px rgba(247, 37, 133, 0.3);

          &:hover:not(:disabled) {
            background-color: #d1144a;
            transform: translateY(-3px);
            box-shadow: 0 6px 12px rgba(247, 37, 133, 0.4);
          }
        `;
      default:
        return `
          background-color: #4361ee;
          color: white;
        `;
    }
  }}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none !important;
    box-shadow: none !important;
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }
`;

export default function Button({
  label,
  children,
  variant = 'primary',
  size = 'medium',
  shape = 'default',
  disabled = false,
  onClick = () => {},
  ...props
}) {
  return (
    <StyledButton
      $variant={variant}
      $size={size}
      $shape={shape}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children ?? label}
    </StyledButton>
  );
}

/* ===============================
   PROP TYPES (DITARUH PALING BAWAH)
   =============================== */
Button.propTypes = {
  label: PropTypes.string,
  children: PropTypes.node,
  variant: PropTypes.oneOf(['primary', 'secondary', 'outline', 'danger']),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  shape: PropTypes.oneOf(['default', 'rounded', 'square']),
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
};