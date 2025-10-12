// src/app/layout.tsx
import './globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata = {
  title: 'Momentum App',
  description: 'Gestión de tareas y colaboración para equipos.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
        <Toaster 
          position="top-center"
          reverseOrder={false}
        />
      </body>
    </html>
  );
} // <-- AÑADE ESTA LLAVE DE CIERRE
