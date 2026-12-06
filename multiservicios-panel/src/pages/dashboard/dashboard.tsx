import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Alert,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  Divider,
  Chip,
  Button,
  ListItemAvatar,
  Avatar,
} from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import { useAppTranslation as useTranslation } from '../../i18n/translate';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import CategoryRoundedIcon from '@mui/icons-material/CategoryRounded';
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded';
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded';
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import WbSunnyRoundedIcon from '@mui/icons-material/WbSunnyRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import CloudRoundedIcon from '@mui/icons-material/CloudRounded';
import WaterDropRoundedIcon from '@mui/icons-material/WaterDropRounded';
import ThunderstormRoundedIcon from '@mui/icons-material/ThunderstormRounded';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
} from 'recharts';
import { useProductos } from '../../hooks/useProductos';
import { useCategorias } from '../../hooks/useCategorias';
import { useDashboardSummary } from '../../hooks/useDashboardSummary';
import { useLogin } from '../../hooks/useLogin';
import { BAR_GRADIENTS } from '../../constants/dashboardConstants';
import { fetchTampicoWeather, WeatherData } from '../../services/weatherService';

const Dashboard: React.FC = () => {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const navigate = useNavigate();

  const { productos, loading: loadingProd } = useProductos();
  const { categorias, loading: loadingCat } = useCategorias();
  const { data: summaryData } = useDashboardSummary();
  const { user } = useLogin();

  const [weather, setWeather] = useState<WeatherData | null>(() => {
    try {
      const saved = localStorage.getItem('dashboard_weather');
      return saved ? (JSON.parse(saved) as WeatherData) : null;
    } catch {
      return null;
    }
  });

  const userName = useMemo(() => {
    const fullName = user?.nombre || user?.email || t('common.userFallback');
    return fullName.split(' ')[0];
  }, [user, t]);

  useEffect(() => {
    let active = true;
    fetchTampicoWeather()
      .then((newWeather) => {
        if (active && newWeather) {
          setWeather(newWeather);
          try {
            localStorage.setItem('dashboard_weather', JSON.stringify(newWeather));
          } catch {
            // Ignore storage errors
          }
        }
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, []);

  const {
    totalProductos,
    totalCategorias,
    valorInventario,
    productosSinStock,
    productosPocoStock,
    prodPorCategoria,
    stockStatusData,
    topValuedProducts,
  } = useMemo(() => {
    let totalValor = 0;
    const sinStock: typeof productos = [];
    const pocoStock: typeof productos = [];

    productos.forEach((p) => {
      totalValor += Number(p.precio) * Number(p.stock);
      if (p.stock === 0) sinStock.push(p);
      else if (p.stock > 0 && p.stock <= 5) pocoStock.push(p);
    });

    const porCategoria = categorias
      .map((cat) => ({
        nombre: cat.nombre,
        cantidad: productos.filter((p) => p.categoria_id === cat.id).length,
      }))
      .sort((a, b) => b.cantidad - a.cantidad)
      .slice(0, 5);

    const topValued = [...productos]
      .map((p) => ({ nombre: p.nombre, valor: Number(p.precio) * Number(p.stock) }))
      .sort((a, b) => b.valor - a.valor)
      .slice(0, 5);

    const statusData = [
      {
        name: t('dashboard.stockIn'),
        value: productos.length - sinStock.length - pocoStock.length,
        color: '#10b981',
      },
      {
        name: t('dashboard.stockLow'),
        value: pocoStock.length,
        color: '#f59e0b',
      },
      {
        name: t('dashboard.stockOut'),
        value: sinStock.length,
        color: '#ef4444',
      },
    ].filter((d) => d.value > 0);

    return {
      totalProductos: productos.length,
      totalCategorias: categorias.length,
      valorInventario: totalValor,
      productosSinStock: sinStock.sort((a, b) => a.nombre.localeCompare(b.nombre)),
      productosPocoStock: pocoStock.sort((a, b) => a.stock - b.stock),
      prodPorCategoria: porCategoria,
      stockStatusData: statusData,
      topValuedProducts: topValued,
    };
  }, [productos, categorias, t]);

  const weatherIcon = useMemo(() => {
    if (!weather) return null;
    const { code, isDay } = weather;
    if (code >= 95) return <ThunderstormRoundedIcon sx={{ fontSize: 34, color: '#fbbf24' }} />;
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
      return <WaterDropRoundedIcon sx={{ fontSize: 34, color: '#38bdf8' }} />;
    }
    if (code === 2 || code === 3 || code === 45 || code === 48) {
      return <CloudRoundedIcon sx={{ fontSize: 34, color: 'text.secondary' }} />;
    }
    return isDay ? (
      <WbSunnyRoundedIcon sx={{ fontSize: 34, color: '#f59e0b' }} />
    ) : (
      <DarkModeRoundedIcon sx={{ fontSize: 34, color: '#818cf8' }} />
    );
  }, [weather]);

  const dateLocale = i18n.language.startsWith('en') ? 'en-US' : 'es-MX';

  const activityItems = useMemo(() => {
    if (summaryData?.recentActivity && summaryData.recentActivity.length > 0) {
      return summaryData.recentActivity.map((item) => ({
        id: item.id,
        accion: item.descripcion ? `${item.accion} — ${item.descripcion}` : item.accion,
        usuario: item.usuario?.nombre || t('common.admin'),
        tiempo: item.fecha ? new Date(item.fecha).toLocaleString(dateLocale) : '-',
        color: '#2563eb',
      }));
    }
    return [
      {
        id: 1,
        accion: t('dashboard.mockLog1'),
        usuario: t('common.admin'),
        tiempo: t('dashboard.mockTime1'),
        color: '#10b981',
      },
      {
        id: 2,
        accion: t('dashboard.mockLog2'),
        usuario: t('common.employee'),
        tiempo: t('dashboard.mockTime2'),
        color: '#3b82f6',
      },
      {
        id: 3,
        accion: t('dashboard.mockLog3'),
        usuario: t('common.admin'),
        tiempo: t('dashboard.mockTimeYesterday'),
        color: '#ef4444',
      },
      {
        id: 4,
        accion: t('dashboard.mockLog4'),
        usuario: t('common.admin'),
        tiempo: t('dashboard.mockTimeYesterday'),
        color: '#8b5cf6',
      },
    ];
  }, [summaryData, t, dateLocale]);

  if (loadingProd || loadingCat) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1, minHeight: 320 }}>
        <CircularProgress />
      </Box>
    );
  }

  const cardSx = {
    borderRadius: 3,
    border: `1px solid ${theme.palette.divider}`,
    height: '100%',
  };

  const tooltipStyle = {
    borderRadius: 10,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
    color: theme.palette.text.primary,
    fontWeight: 600,
    padding: '8px 12px',
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, flex: 1 }}>
      <Container maxWidth="xl" disableGutters>
        <Card
          elevation={0}
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 3,
            flexWrap: 'wrap',
            gap: 2.5,
            borderRadius: 3,
            px: { xs: 2.5, md: 4 },
            py: 3,
            border: `1px solid ${theme.palette.divider}`,
            background:
              theme.palette.mode === 'dark'
                ? 'linear-gradient(135deg, rgba(30, 58, 138, 0.35) 0%, rgba(15, 23, 42, 0.8) 100%)'
                : 'linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%)',
          }}
        >
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5, color: 'text.primary' }}>
              {t('dashboard.welcome', { name: userName })}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontWeight: 500, fontSize: '1rem' }}>
              {t('dashboard.subtitle')}
            </Typography>
          </Box>

          {weather && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              {weatherIcon}
              <Box>
                <Typography sx={{ fontSize: '1.45rem', fontWeight: 800, lineHeight: 1, color: 'text.primary' }}>
                  {weather.temp}°C
                </Typography>
                <Typography sx={{ fontSize: '0.82rem', fontWeight: 600, color: 'text.secondary', mt: 0.5 }}>
                  {t('dashboard.city')}
                </Typography>
              </Box>
            </Box>
          )}
        </Card>

        <Box sx={{ display: 'flex', gap: 1.5, mb: 3, flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            color="primary"
            disableElevation
            startIcon={<AddCircleOutlineRoundedIcon />}
            onClick={() => navigate('/catalogo/productos')}
            sx={{ borderRadius: 2, fontWeight: 600 }}
          >
            {t('dashboard.newProduct')}
          </Button>
          <Button
            variant="contained"
            color="secondary"
            disableElevation
            startIcon={<CategoryRoundedIcon />}
            onClick={() => navigate('/catalogo/categorias')}
            sx={{ borderRadius: 2, fontWeight: 600 }}
          >
            {t('dashboard.newCategory')}
          </Button>
          <Button
            variant="contained"
            color="success"
            disableElevation
            startIcon={<PersonAddAlt1RoundedIcon />}
            onClick={() => navigate('/usuarios')}
            sx={{ borderRadius: 2, fontWeight: 600, color: '#ffffff' }}
          >
            {t('dashboard.newUser')}
          </Button>
        </Box>

        {productosSinStock.length > 0 && (
          <Alert
            severity="error"
            icon={<ErrorOutlineRoundedIcon fontSize="inherit" />}
            sx={{ mb: 3, borderRadius: 3 }}
          >
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              {t('dashboard.outOfStockTitle')}
            </Typography>
            {productosSinStock.length === 1
              ? t('dashboard.outOfStockSingle')
              : t('dashboard.outOfStockPlural', { count: productosSinStock.length })}
          </Alert>
        )}

        <Grid container spacing={2.5} sx={{ mb: 3 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card elevation={0} sx={cardSx}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', p: 2.5 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 46,
                    height: 46,
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.primary.main, 0.12),
                    color: 'primary.main',
                    mr: 2,
                  }}
                >
                  <Inventory2RoundedIcon />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>
                    {t('dashboard.kpiTotalProducts')}
                  </Typography>
                  <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: 'text.primary' }}>
                    {totalProductos}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card elevation={0} sx={cardSx}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', p: 2.5 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 46,
                    height: 46,
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.secondary.main, 0.12),
                    color: 'secondary.main',
                    mr: 2,
                  }}
                >
                  <CategoryRoundedIcon />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>
                    {t('dashboard.kpiActiveCategories')}
                  </Typography>
                  <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: 'text.primary' }}>
                    {totalCategorias}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card elevation={0} sx={cardSx}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', p: 2.5 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 46,
                    height: 46,
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.success.main, 0.12),
                    color: 'success.main',
                    mr: 2,
                  }}
                >
                  <AttachMoneyRoundedIcon />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>
                    {t('dashboard.kpiInventoryValue')}
                  </Typography>
                  <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: 'text.primary' }}>
                    ${valorInventario.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card elevation={0} sx={cardSx}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', p: 2.5 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 46,
                    height: 46,
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.warning.main, 0.12),
                    color: 'warning.main',
                    mr: 2,
                  }}
                >
                  <WarningAmberRoundedIcon />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>
                    {t('dashboard.kpiLowStock')}
                  </Typography>
                  <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: 'text.primary' }}>
                    {productosPocoStock.length}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Card elevation={0} sx={cardSx}>
              <CardContent>
                <Typography sx={{ fontSize: '1.05rem', fontWeight: 700, color: 'text.primary', mb: 2.5 }}>
                  {t('dashboard.chartCategoryDist')}
                </Typography>
                {prodPorCategoria.length === 0 ? (
                  <Typography sx={{ color: 'text.secondary', textAlign: 'center', py: 4 }}>
                    {t('dashboard.chartNoCategories')}
                  </Typography>
                ) : (
                  <Box sx={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={prodPorCategoria} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          {BAR_GRADIENTS.map((grad) => (
                            <linearGradient key={grad.id} id={grad.id} x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor={grad.start} stopOpacity={1} />
                              <stop offset="100%" stopColor={grad.end} stopOpacity={1} />
                            </linearGradient>
                          ))}
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.palette.divider} />
                        <XAxis dataKey="nombre" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: theme.palette.text.secondary }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: theme.palette.text.secondary }} allowDecimals={false} />
                        <RechartsTooltip contentStyle={tooltipStyle} />
                        <Bar
                          dataKey="cantidad"
                          radius={[6, 6, 0, 0]}
                          barSize={38}
                          name={t('dashboard.chartProductsSeries')}
                          isAnimationActive={false}
                        >
                          {prodPorCategoria.map((_entry, index) => (
                            <Cell key={`bar-${index}`} fill={`url(#${BAR_GRADIENTS[index % BAR_GRADIENTS.length].id})`} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Card elevation={0} sx={cardSx}>
              <CardContent>
                <Typography sx={{ fontSize: '1.05rem', fontWeight: 700, color: 'text.primary', mb: 2.5 }}>
                  {t('dashboard.chartStockStatus')}
                </Typography>
                {stockStatusData.length === 0 ? (
                  <Typography sx={{ color: 'text.secondary', textAlign: 'center', py: 4 }}>
                    {t('dashboard.chartNoStockData')}
                  </Typography>
                ) : (
                  <Box sx={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={stockStatusData}
                          innerRadius={75}
                          outerRadius={105}
                          paddingAngle={4}
                          dataKey="value"
                          stroke="none"
                          isAnimationActive={false}
                        >
                          {stockStatusData.map((entry, index) => (
                            <Cell key={`pie-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <RechartsTooltip contentStyle={tooltipStyle} />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                      </PieChart>
                    </ResponsiveContainer>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Card elevation={0} sx={cardSx}>
              <CardContent>
                <Typography sx={{ fontSize: '1.05rem', fontWeight: 700, color: 'text.primary', mb: 2.5 }}>
                  {t('dashboard.chartTopValued')}
                </Typography>
                {topValuedProducts.length === 0 ? (
                  <Typography sx={{ color: 'text.secondary', textAlign: 'center', py: 4 }}>
                    {t('dashboard.chartNotEnoughData')}
                  </Typography>
                ) : (
                  <Box sx={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={topValuedProducts} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorValor" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.palette.divider} />
                        <XAxis dataKey="nombre" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: theme.palette.text.secondary }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: theme.palette.text.secondary }} tickFormatter={(val: number) => `$${val}`} />
                        <RechartsTooltip
                          contentStyle={tooltipStyle}
                          formatter={(value) => [
                            `$${Number(value ?? 0).toLocaleString('en-US', {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}`,
                            t('dashboard.chartTotalValue'),
                          ]}
                        />
                        <Area
                          type="monotone"
                          dataKey="valor"
                          stroke="#10b981"
                          strokeWidth={3}
                          fillOpacity={1}
                          fill="url(#colorValor)"
                          isAnimationActive={false}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Card elevation={0} sx={cardSx}>
              <CardContent sx={{ p: 0 }}>
                <Typography sx={{ p: 2.5, pb: 1, fontSize: '1.05rem', fontWeight: 700, color: 'text.primary' }}>
                  {t('dashboard.lowStockTitle')}
                </Typography>
                {productosPocoStock.length === 0 ? (
                  <Typography sx={{ px: 3, py: 4, color: 'text.secondary', textAlign: 'center' }}>
                    {t('dashboard.lowStockEmpty')}
                  </Typography>
                ) : (
                  <List sx={{ pt: 0 }}>
                    {productosPocoStock.slice(0, 6).map((prod, index) => (
                      <React.Fragment key={prod.id}>
                        <ListItem sx={{ px: 2.5, py: 1.25 }}>
                          <ListItemText
                            primary={<Typography sx={{ fontWeight: 600, color: 'text.primary' }}>{prod.nombre}</Typography>}
                            secondary={t('dashboard.priceLabel', { price: `$${Number(prod.precio).toFixed(2)}` })}
                          />
                          <Chip
                            label={t('dashboard.stockBadge', { count: prod.stock })}
                            size="small"
                            color={prod.stock <= 2 ? 'error' : 'warning'}
                            sx={{ fontWeight: 600 }}
                          />
                        </ListItem>
                        {index < productosPocoStock.length - 1 && index < 5 && <Divider sx={{ mx: 2.5 }} />}
                      </React.Fragment>
                    ))}
                  </List>
                )}
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Card elevation={0} sx={cardSx}>
              <CardContent sx={{ p: 0 }}>
                <Typography
                  sx={{
                    p: 2.5,
                    pb: 1,
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    color: 'text.primary',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                  }}
                >
                  <HistoryRoundedIcon sx={{ color: 'text.secondary' }} />
                  {t('dashboard.recentActivityTitle')}
                </Typography>
                <List sx={{ pt: 0 }}>
                  {activityItems.map((log, index) => (
                    <React.Fragment key={log.id}>
                      <ListItem sx={{ px: 2.5, py: 1.5 }}>
                        <ListItemAvatar>
                          <Avatar
                            sx={{
                              bgcolor: alpha(log.color, 0.14),
                              color: log.color,
                              width: 38,
                              height: 38,
                              fontWeight: 700,
                              fontSize: '0.95rem',
                            }}
                          >
                            {log.usuario.charAt(0).toUpperCase()}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <Typography sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.94rem' }}>
                              {log.accion}
                            </Typography>
                          }
                          secondary={
                            <Typography sx={{ color: 'text.secondary', fontSize: '0.8rem', mt: 0.25 }}>
                              {t('dashboard.byUser')}{' '}
                              <Box component="span" sx={{ fontWeight: 600 }}>
                                {log.usuario}
                              </Box>{' '}
                              • {log.tiempo}
                            </Typography>
                          }
                        />
                      </ListItem>
                      {index < activityItems.length - 1 && <Divider sx={{ mx: 2.5 }} />}
                    </React.Fragment>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Dashboard;
