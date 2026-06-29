import './globals.css';

export const metadata = {
  title: 'U.D Lahiru Sandaruwan | Full Stack Developer',
  description: 'Modern portfolio website for U.D Lahiru Sandaruwan, Full Stack Developer, Software Engineer, UI/UX Designer, and Graphic Designer.',
  icons: {
    icon: '/favicon.ico'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
