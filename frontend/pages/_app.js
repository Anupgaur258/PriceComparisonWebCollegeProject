import '@/styles/globals.css';
import { Toaster } from 'react-hot-toast';
import Layout from '@/components/Layout/Layout';
import { MotionConfig } from 'framer-motion';

function MyApp({ Component, pageProps }) {
  return (
    <MotionConfig reducedMotion="user">
      <Layout>
        <Component {...pageProps} />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1e293b',
              color: '#fff',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '0.75rem',
              padding: '16px',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
            loading: {
              iconTheme: {
                primary: '#0ea5e9',
                secondary: '#fff',
              },
            },
          }}
        />
      </Layout>
    </MotionConfig>
  );
}

export default MyApp;