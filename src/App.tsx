import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { SelectionProvider } from './contexts/SelectionContext';
import { StoreSettingsProvider } from './contexts/StoreSettingsContext';
import { ThemeProvider } from './contexts/ThemeContext';
import ToastContainer from './components/ui/Toast';
import WhatsAppButton from './components/whatsapp/WhatsAppButton';
import ThemeIndicator from './components/ui/ThemeIndicator';
import Layout from './components/layout/Layout';
import AdminLayout from './components/layout/AdminLayout';

import Home from './pages/public/Home';
import Shop from './pages/public/Shop';
import ShopByAge from './pages/public/ShopByAge';
import ShopByCategory from './pages/public/ShopByCategory';
import NewArrivals from './pages/public/NewArrivals';
import Gifts from './pages/public/Gifts';
import ProductDetail from './pages/public/ProductDetail';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import Selection from './pages/public/Selection';

import AdminLogin from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';
import ProductForm from './pages/admin/ProductForm';
import AdminCategories from './pages/admin/Categories';
import CategoryForm from './pages/admin/CategoryForm';
import AdminAgeGroups from './pages/admin/AgeGroups';
import AdminStoreSettings from './pages/admin/StoreSettings';

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <StoreSettingsProvider>
          <AuthProvider>
            <SelectionProvider>
              <ToastContainer />
              <ThemeIndicator />
              <Routes>
                <Route element={<Layout />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/shop/age" element={<ShopByAge />} />
                  <Route path="/shop/age/:ageId" element={<ShopByAge />} />
                  <Route path="/shop/category" element={<ShopByCategory />} />
                  <Route path="/shop/category/:categoryId" element={<ShopByCategory />} />
                  <Route path="/new-arrivals" element={<NewArrivals />} />
                  <Route path="/gifts" element={<Gifts />} />
                  <Route path="/product/:slug" element={<ProductDetail />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/selection" element={<Selection />} />
                </Route>

                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<Dashboard />} />
                  <Route path="products" element={<AdminProducts />} />
                  <Route path="products/new" element={<ProductForm />} />
                  <Route path="products/edit/:id" element={<ProductForm />} />
                  <Route path="categories" element={<AdminCategories />} />
                  <Route path="categories/new" element={<CategoryForm />} />
                  <Route path="categories/edit/:id" element={<CategoryForm />} />
                  <Route path="age-groups" element={<AdminAgeGroups />} />
                  <Route path="settings" element={<AdminStoreSettings />} />
                </Route>
              </Routes>
              <WhatsAppButton />
            </SelectionProvider>
          </AuthProvider>
        </StoreSettingsProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
