/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0C831F',
                    tint: '#E8F5E9',
                   
                
                
                
                
                
                    
                
                
            },
                text: {
                    dark: '#1D1D1D',
                    muted: '#6B7280',
                },
                borderBase: '#E5E7EB',
                danger: '#EF4444',
                success: '#0C831F',
                background: '#FFFFFF',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            boxShadow: {
                card: '0 1px 4px rgba(0,0,0,0.08)',
            },
            borderRadius: {
                card: '16px',
                full: '999px',
            },
        },
    },
    plugins: [],
};
