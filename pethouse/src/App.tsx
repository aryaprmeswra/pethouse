import { Route, Routes } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { ROUTES } from "@/constants/routes";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { NotificationProvider } from "@/context/NotificationContext";
import { ToastProvider } from "@/context/ToastContext";
import { AccountPage } from "@/pages/AccountPage";
import { BreedingPage } from "@/pages/BreedingPage";
import { CartPage } from "@/pages/CartPage";
import { CashierPage } from "@/pages/CashierPage";
function StaffRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  if (isLoading) return null;
  if (!user || !["admin", "cashier"].includes((user as UserWithRole).role ?? "")) return <NotFoundPage />;
  return <>{children}</>;
}

type UserWithRole = { role?: string };
import { CheckoutPage } from "@/pages/CheckoutPage";
import { ClinicPage } from "@/pages/ClinicPage";
import { ContactPage } from "@/pages/ContactPage";
import { DoctorsPage } from "@/pages/DoctorsPage";
import { EducationPage } from "@/pages/EducationPage";
import { HomePage } from "@/pages/HomePage";
import { LoginPage } from "@/pages/LoginPage";
import { MedicalRecordPolicyPage, TermsPage } from "@/pages/LegalPages";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { NotificationsPage } from "@/pages/NotificationsPage";
import { PetShopPage } from "@/pages/PetShopPage";
import { ProductDetailPage } from "@/pages/ProductDetailPage";

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <CartProvider>
          <NotificationProvider>
            <Routes>
              <Route element={<MainLayout />}>
                <Route path={ROUTES.home} element={<HomePage />} />
                <Route path={ROUTES.petShop} element={<PetShopPage />} />
                <Route path={`${ROUTES.petShop}/:productId`} element={<ProductDetailPage />} />
                <Route path={ROUTES.clinic} element={<ProtectedRoute><ClinicPage /></ProtectedRoute>} />
                <Route path={ROUTES.doctors} element={<DoctorsPage />} />
                <Route path={ROUTES.education} element={<EducationPage />} />
                <Route path={ROUTES.contact} element={<ContactPage />} />
                <Route path={ROUTES.terms} element={<TermsPage />} />
                <Route path={ROUTES.medicalRecordPolicy} element={<MedicalRecordPolicyPage />} />
                <Route path={ROUTES.login} element={<LoginPage />} />
                <Route path="*" element={<NotFoundPage />} />
                
                {/* Protected routes */}
                <Route path={ROUTES.cart} element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
                <Route path={ROUTES.checkout} element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
                <Route path={ROUTES.breeding} element={<BreedingPage />} />
                <Route path={ROUTES.account} element={<ProtectedRoute><AccountPage /></ProtectedRoute>} />
                <Route path={ROUTES.notifications} element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
                <Route path={ROUTES.cashier} element={<StaffRoute><CashierPage /></StaffRoute>} />
                <Route path={ROUTES.admin} element={<StaffRoute><CashierPage /></StaffRoute>} />
              </Route>
            </Routes>
          </NotificationProvider>
        </CartProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
