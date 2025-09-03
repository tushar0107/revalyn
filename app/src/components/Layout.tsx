import { useContext } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { AppContext } from '@/redux/AppContext';

interface LayoutProps{
    children:any;
}

const Layout:React.FC<LayoutProps> = ({ children }) => {
  const { loading } = useContext<any>(AppContext);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />

      {loading && (
        <div id="loader">
          <div id="loading-message">
            <div id="spinner"></div>
            <span>Loading...</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;
