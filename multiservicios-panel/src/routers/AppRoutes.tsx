import React, { Suspense, lazy } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import { RUTAS_CONFIG } from './rutasConfig';
import { RequireAuth } from './RequireAuth';
import { useAppTranslation as useTranslation } from '../i18n/translate';

const LoginPage = lazy(() => import('../pages/login/login'));
const Dashboard = lazy(() => import('../pages/dashboard/dashboard'));
const GeneralSettings = lazy(() => import('../pages/settings/generalSettings'));
const UnderConstruction = lazy(() => import('../pages/construction/UnderConstruction'));
const CategoryPage = lazy(() => import('../pages/category/category'));
const ProductPage = lazy(() => import('../pages/products/products'));
const UsuariosPage = lazy(() => import('../pages/users/users'));
const ImagenesPage = lazy(() => import('../pages/images/image'));

const PageFallback: React.FC = () => (
  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, minHeight: 320 }}>
    <CircularProgress size={32} />
  </Box>
);

const AppRoutes: React.FC = () => {
  const { t } = useTranslation();

  return (
    <BrowserRouter>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <MainLayout>
                  <Dashboard />
                </MainLayout>
              </RequireAuth>
            }
          />

          {RUTAS_CONFIG.map((group) =>
            group.categorias.map((cat) => (
              <Route
                key={cat.ruta}
                path={cat.ruta || '#'}
                element={
                  <RequireAuth>
                    <MainLayout>
                      {cat.ruta === '/configuracion' ? (
                        <GeneralSettings />
                      ) : cat.ruta === '/catalogo/categorias' ? (
                        <CategoryPage />
                      ) : cat.ruta === '/catalogo/productos' ? (
                        <ProductPage />
                      ) : cat.ruta === '/catalogo/imagenes' ? (
                        <ImagenesPage />
                      ) : cat.ruta === '/usuarios' ? (
                        <UsuariosPage />
                      ) : (
                        <UnderConstruction title={t(`menu.${cat.tag}`, { defaultValue: cat.opcion })} />
                      )}
                    </MainLayout>
                  </RequireAuth>
                }
              />
            )),
          )}

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRoutes;
