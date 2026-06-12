import { createBrowserRouter, Navigate } from 'react-router-dom'
import { ProtectedRoute, PublicRoute } from '@/components'
import { AuthLayout, MainLayout } from '@/layouts'
import {
  CategoryCreatePage,
  CategoryEditPage,
  CategoryListPage,
} from '@/pages/categories'
import {
  CustomerCreatePage,
  CustomerDetailPage,
  CustomerListPage,
} from '@/pages/customers'
import {
  ProductAliasCreatePage,
  ProductAliasEditPage,
  ProductAliasListPage,
} from '@/pages/product-aliases'
import { InvoiceDetailPage, InvoiceListPage } from '@/pages/invoices'
import { PaymentCreatePage, PaymentListPage } from '@/pages/payments'
import {
  CustomerReportPage,
  ProductReportPage,
  SalesReportPage,
} from '@/pages/reports'
import {
  VoiceLearningEditPage,
  VoiceLearningListPage,
} from '@/pages/voice-learning'
import {
  ProductCreatePage,
  ProductDetailPage,
  ProductEditPage,
  ProductListPage,
} from '@/pages/products'
import { BillingPage } from '@/pages/BillingPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { LoginPage } from '@/pages/LoginPage'
import { RegisterPage } from '@/pages/RegisterPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { SettingsPage } from '@/pages/SettingsPage'
import { ROUTES } from './paths'

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <Navigate to={ROUTES.DASHBOARD} replace />,
  },
  {
    element: <PublicRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: ROUTES.LOGIN,
            element: <LoginPage />,
          },
          {
            path: ROUTES.REGISTER,
            element: <RegisterPage />,
          },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: ROUTES.DASHBOARD,
            element: <DashboardPage />,
          },
          {
            path: ROUTES.BILLING,
            element: <BillingPage />,
          },
          {
            path: ROUTES.INVOICES,
            element: <InvoiceListPage />,
          },
          {
            path: ROUTES.INVOICE_DETAIL,
            element: <InvoiceDetailPage />,
          },
          {
            path: ROUTES.PAYMENTS,
            element: <PaymentListPage />,
          },
          {
            path: ROUTES.PAYMENT_CREATE,
            element: <PaymentCreatePage />,
          },
          {
            path: ROUTES.REPORTS,
            element: <Navigate to={ROUTES.REPORTS_SALES} replace />,
          },
          {
            path: ROUTES.REPORTS_SALES,
            element: <SalesReportPage />,
          },
          {
            path: ROUTES.REPORTS_CUSTOMERS,
            element: <CustomerReportPage />,
          },
          {
            path: ROUTES.REPORTS_PRODUCTS,
            element: <ProductReportPage />,
          },
          {
            path: ROUTES.CATEGORIES,
            element: <CategoryListPage />,
          },
          {
            path: ROUTES.CATEGORY_CREATE,
            element: <CategoryCreatePage />,
          },
          {
            path: ROUTES.CATEGORY_EDIT,
            element: <CategoryEditPage />,
          },
          {
            path: ROUTES.PRODUCTS,
            element: <ProductListPage />,
          },
          {
            path: ROUTES.PRODUCT_CREATE,
            element: <ProductCreatePage />,
          },
          {
            path: ROUTES.PRODUCT_DETAIL,
            element: <ProductDetailPage />,
          },
          {
            path: ROUTES.PRODUCT_EDIT,
            element: <ProductEditPage />,
          },
          {
            path: ROUTES.PRODUCT_ALIASES,
            element: <ProductAliasListPage />,
          },
          {
            path: ROUTES.PRODUCT_ALIAS_CREATE,
            element: <ProductAliasCreatePage />,
          },
          {
            path: ROUTES.PRODUCT_ALIAS_EDIT,
            element: <ProductAliasEditPage />,
          },
          {
            path: ROUTES.VOICE_LEARNING,
            element: <VoiceLearningListPage />,
          },
          {
            path: ROUTES.VOICE_LEARNING_EDIT,
            element: <VoiceLearningEditPage />,
          },
          {
            path: ROUTES.CUSTOMERS,
            element: <CustomerListPage />,
          },
          {
            path: ROUTES.CUSTOMER_CREATE,
            element: <CustomerCreatePage />,
          },
          {
            path: ROUTES.CUSTOMER_DETAIL,
            element: <CustomerDetailPage />,
          },
          {
            path: ROUTES.SETTINGS,
            element: <SettingsPage />,
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])
