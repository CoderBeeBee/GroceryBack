export const emailTheme = {
  colors: {
    primary: '#527a50',
    primaryLight: '#dcebd8',
    primaryDark: '#194414',

    background: '#f4f4f5',
    surface: '#ffffff',
    surfaceSecondary: '#f9fafb',

    text: '#374151',
    textSecondary: '#6b7280',
    muted: '#9ca3af',

    border: '#e5e7eb',

    success: '#16a34a',
    danger: '#dc2626',
    warning: '#f59e0b',

    white: '#ffffff',
    black: '#000000',
  },

  typography: {
    fontFamily: 'Arial, Helvetica, sans-serif',

    sizes: {
      xs: '11px',
      sm: '12px',
      base: '15px',
      md: '16px',
      lg: '20px',
      xl: '24px',
      xxl: '32px',
    },

    lineHeights: {
      tight: '1.2',
      normal: '1.5',
      relaxed: '1.6',
    },
  },

  layout: {
    containerWidth: '600px',
    containerRadius: '8px',

    pagePadding: '32px 16px',
    contentPadding: '32px',
    headerPadding: '24px 32px',
    footerPadding: '24px 32px',
  },

  branding: {
    name: 'CoderBee',
    email: 'codingBeeBee@gmail.com',
    // emailNewsletter: 'newsletter@coderbee.com',
    emailNewsletter: 'codingBeeBee@gmail.com',
    replyTo: 'hello@coderbee.com',
    website: process.env.SITE_URL,
  },
} as const

// Backward compatibility
export const mainColor = emailTheme.colors.primary

export default emailTheme