export const lightTheme = {
  name: 'light',
  colors: {
    primary: '#758cbeff',
    secondary: '#58436dff',
    background: '#ffffff',
    text: '#333333',
    headerBg: '#ffffff',
    headerText: '#333333',
    border: '#e5e7eb',
    hover: '#f3f4f6',
    gradient: 'linear-gradient(135deg, #758cbeff, #58436dff)',
  },
  spacing: {
    small: '8px',
    medium: '16px',
    large: '24px',
    xlarge: '32px',
  },
  borderRadius: '6px',
  shadows: {
    small: '0 2px 6px rgba(0, 0, 0, 0.08)',
    medium: '0 4px 12px rgba(0, 0, 0, 0.1)',
  }
};

export const darkTheme = {
  name: 'dark',
  colors: {
    primary: '#9ba8d5',
    secondary: '#7a6394',
    background: '#1f2937',
    text: '#f9fafb',
    headerBg: '#111827',
    headerText: '#ffffff',
    border: '#374151',
    hover: '#374151',
    gradient: 'linear-gradient(135deg, #1f2937, #111827)',
  },
  spacing: {
    small: '8px',
    medium: '16px',
    large: '24px',
    xlarge: '32px',
  },
  borderRadius: '6px',
  shadows: {
    small: '0 2px 6px rgba(0, 0, 0, 0.2)',
    medium: '0 4px 12px rgba(0, 0, 0, 0.3)',
  }
};

export const colorfulTheme = {
  name: 'colorful',
  colors: {
    primary: '#ff6b8b',
    secondary: '#20c997',
    background: '#f8f9fa',
    text: '#212529',
    headerBg: '#ff6b8b',
    headerText: '#ffffff',
    border: '#dee2e6',
    hover: '#ffdde1',
    gradient: 'linear-gradient(135deg, #ff6b8b, #20c997)',
  },
  spacing: {
    small: '8px',
    medium: '16px',
    large: '24px',
    xlarge: '32px',
  },
  borderRadius: '8px',
  shadows: {
    small: '0 2px 6px rgba(255, 107, 139, 0.2)',
    medium: '0 4px 12px rgba(32, 201, 151, 0.2)',
  }
};

export const themes = {
  light: lightTheme,
  dark: darkTheme,
  colorful: colorfulTheme
};

export default lightTheme;