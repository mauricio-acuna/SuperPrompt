import '@/styles/globals.css';
import { Inter, JetBrains_Mono, Poppins } from 'next/font/google';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Metadata } from 'next';

// Configuración de fuentes
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const poppins = Poppins({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

// Metadata de la aplicación
export const metadata: Metadata = {
  title: {
    default: 'SuperPrompt - Professional AI Development Prompts',
    template: '%s | SuperPrompt',
  },
  description:
    'The ultimate platform for professional AI-powered software development. Optimized prompts, pre-built contexts, and best practices for developers working with AI agents.',
  keywords: [
    'AI prompts',
    'software development',
    'artificial intelligence',
    'developer tools',
    'programming',
    'code generation',
    'AI agents',
    'development workflow',
    'best practices',
    'prompt engineering',
  ],
  authors: [{ name: 'SuperPrompt Team' }],
  creator: 'SuperPrompt',
  publisher: 'SuperPrompt',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['es_ES'],
    url: 'https://superprompt.dev',
    siteName: 'SuperPrompt',
    title: 'SuperPrompt - Professional AI Development Prompts',
    description:
      'The ultimate platform for professional AI-powered software development. Optimized prompts, pre-built contexts, and best practices.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SuperPrompt - Professional AI Development Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SuperPrompt - Professional AI Development Prompts',
    description:
      'The ultimate platform for professional AI-powered software development. Optimized prompts and best practices.',
    images: ['/images/twitter-image.png'],
    creator: '@superprompt',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: 'https://superprompt.dev',
  },
  category: 'technology',
};

// Configuración del viewport
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#1976d2' },
    { media: '(prefers-color-scheme: dark)', color: '#1976d2' },
  ],
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang='en'
      className={`${inter.variable} ${jetbrainsMono.variable} ${poppins.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Preconnect para optimización de carga */}
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin='anonymous' />
        
        {/* Meta tags adicionales */}
        <meta name='format-detection' content='telephone=no' />
        <meta name='mobile-web-app-capable' content='yes' />
        <meta name='apple-mobile-web-app-capable' content='yes' />
        <meta name='apple-mobile-web-app-status-bar-style' content='black-translucent' />
        
        {/* Structured Data */}
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'SuperPrompt',
              description:
                'Professional AI development prompts and best practices for software developers',
              url: 'https://superprompt.dev',
              potentialAction: {
                '@type': 'SearchAction',
                target: 'https://superprompt.dev/search?q={search_term_string}',
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />
      </head>
      <body className='min-h-screen bg-background font-sans antialiased'>
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
