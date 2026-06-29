import './globals.css';

export const metadata = {
  title: 'U.D Lahiru Sandaruwan | Full Stack Developer',
  description: 'Modern portfolio website for U.D Lahiru Sandaruwan, Full Stack Developer, Software Engineer, UI/UX Designer, and Graphic Designer.',
  icons: {
    icon: '/UDLO.png',
    shortcut: '/UDLO.png',
    apple: '/UDLO.png'
  },
  openGraph: {
    title: 'U.D Lahiru Sandaruwan | Full Stack Developer',
    description: 'Modern portfolio website for U.D Lahiru Sandaruwan, Full Stack Developer, Software Engineer, UI/UX Designer, and Graphic Designer.',
    images: ['/UDLO.png'],
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'U.D Lahiru Sandaruwan | Full Stack Developer',
    description: 'Full Stack Developer, Software Engineer, UI/UX & Graphic Designer.',
    images: ['/UDLO.png']
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
