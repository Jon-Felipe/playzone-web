import { BrowserRouter, Routes, Route } from 'react-router';

// pages
import HomePage from './pages/HomePage/HomePage';
import StorePage from './pages/StorePage/StorePage';
import CartPage from './pages/Checkout/CartPage/CartPage';
import PaymentPage from './pages/Checkout/PaymentPage/PaymentPage';
import ReviewPage from './pages/Checkout/ReviewPage/ReviewPage';
import LoginPage from './pages/LoginPage/LoginPage';
import RegisterPage from './pages/RegisterPage/RegisterPage';
import ProfilePage from './pages/ProfilePage/ProfilePage';
import SettingsPage from './pages/ProfilePage/SettingsPage/SettingsPage';
import PublisherStudio from './pages/ProfilePage/PublisherStudio/PublisherStudio';
import CreateGamePage from './pages/ProfilePage/PublisherStudio/CreateGamePage';
import GamesPage from './pages/GamesPage/GamesPage';
import GenresPage from './pages/GenresPage/GenresPage';
import PublisherPage from './pages/PublishersPage/PublisherPage';

// components
import SiteLayout from './components/Layouts/SiteLayout';
import CheckoutLayout from './components/Layouts/CheckoutLayout';
import ProfileLayout from './components/Layouts/ProfileLayout';
import RequireAuth from './components/Layouts/RequireAuth';
import SessionBootstrap from './components/Layouts/SessionBootstrap';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SessionBootstrap />}>
          <Route path='/' element={<SiteLayout />}>
            <Route index element={<HomePage />} />
            <Route path='store' element={<StorePage />} />
            <Route path='store/genres' element={<GenresPage />} />
            <Route path='store/publishers' element={<PublisherPage />} />
            <Route path='login' element={<LoginPage />} />
            <Route path='register' element={<RegisterPage />} />
            <Route element={<RequireAuth />}>
              <Route path='profile' element={<ProfileLayout />}>
                <Route index element={<ProfilePage />} />
                <Route path='settings' element={<SettingsPage />} />
                <Route path='publisher' element={<PublisherStudio />} />
                <Route
                  path='publisher/games/new'
                  element={<CreateGamePage />}
                />
              </Route>
            </Route>
            <Route path='games/:slug' element={<GamesPage />} />
            <Route path='cart' element={<CheckoutLayout />}>
              <Route index element={<CartPage />} />
              <Route element={<RequireAuth />}>
                <Route path='payment' element={<PaymentPage />} />
                <Route path='review' element={<ReviewPage />} />
              </Route>
            </Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
