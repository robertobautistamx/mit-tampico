import React, { Suspense, lazy } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import { RequireAuth } from './RequireAuth';

const LoginPage = lazy(() => import('../pages/login/login'));
const Dashboard = lazy(() => import('../pages/dashboard/dashboard'));
const GeneralSettings = lazy(() => import('../pages/settings/generalSettings'));
const CategoryPage = lazy(() => import('../pages/category/category'));
const ProductPage = lazy(() => import('../pages/products/products'));
const UsuariosPage = lazy(() => import('../pages/users/users'));
const ImagenesPage = lazy(() => import('../pages/images/image'));
const SitesPage = lazy(() => import('../pages/sites/SitesPage'));
const ContentEditorPage = lazy(() => import('../pages/content/ContentEditorPage'));
const MediaManagerPage = lazy(() => import('../pages/media/MediaManagerPage'));
const ResponsesPage = lazy(() => import('../pages/responses/ResponsesPage'));

const PageFallback: React.FC = () => (
  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, minHeight: 320 }}>
    <CircularProgress size={32} />
  </Box>
);

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <RequireAuth>
    <MainLayout>{children}</MainLayout>
  </RequireAuth>
);

const AppRoutes: React.FC = () => (
  <BrowserRouter>
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/sitios"
          element={
            <ProtectedRoute>
              <SitesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contenido"
          element={
            <ProtectedRoute>
              <ContentEditorPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/medios"
          element={
            <ProtectedRoute>
              <MediaManagerPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/respuestas"
          element={
            <ProtectedRoute>
              <ResponsesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/catalogo/categorias"
          element={
            <ProtectedRoute>
              <CategoryPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/catalogo/productos"
          element={
            <ProtectedRoute>
              <ProductPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/catalogo/imagenes"
          element={
            <ProtectedRoute>
              <ImagenesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/usuarios"
          element={
            <ProtectedRoute>
              <UsuariosPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/configuracion"
          element={
            <ProtectedRoute>
              <GeneralSettings />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default AppRoutes;
