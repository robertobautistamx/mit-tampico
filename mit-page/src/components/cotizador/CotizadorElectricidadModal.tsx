import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button as MuiButton,
  Dialog,
  DialogActions,
  DialogContent,
  Grid,
  IconButton,
  MenuItem,
  Paper,
  Snackbar,
  TextField,
  Typography,
} from '@mui/material';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { useAppTranslation } from '../../i18n/translate';
import { exportCotizacionExcel } from '../../utils/excelExporter';
import type { CotizacionItem, CotizacionData } from '../../interfaces/cotizador/cotizacion';
import { PRESET_CATALOGO } from '../../constants/cotizadorCatalogo';
import { numeroALetras } from '../../utils/numberToWords';
import { MIT_COLORS, MIT_FONTS } from '../../theme/tokens';

interface CotizadorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CotizadorElectricidadModal: React.FC<CotizadorModalProps> = ({ isOpen, onClose }) => {
  const { t } = useAppTranslation();

  const [cliente, setCliente] = useState('');
  const [obra, setObra] = useState('');
  const [ubicacion, setUbicacion] = useState('');
  const [descripcionTrabajos, setDescripcionTrabajos] = useState('');
  const [consecutivo, setConsecutivo] = useState('');
  const [fecha] = useState(() => new Date().toISOString().split('T')[0]);
  const [items, setItems] = useState<CotizacionItem[]>([
    {
      clave: '101',
      concepto: '',
      unidad: 'SERVICIO',
      cantidad: 1,
      precioUnitario: 0,
    },
  ]);
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const handleAddItem = (presetIndex?: number) => {
    if (presetIndex !== undefined && PRESET_CATALOGO[presetIndex]) {
      const p = PRESET_CATALOGO[presetIndex];
      setItems((prev) => [
        ...prev,
        {
          clave: p.clave,
          concepto: p.concepto,
          unidad: p.unidad,
          cantidad: 1,
          precioUnitario: p.precioUnitario,
        },
      ]);
      return;
    }

    setItems((prev) => [
      ...prev,
      {
        clave: `${100 + prev.length + 1}`,
        concepto: '',
        unidad: t('cotizador.defaultUnit'),
        cantidad: 1,
        precioUnitario: 0,
      },
    ]);
  };

  const handleRemoveItem = (index: number) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleItemChange = <K extends keyof CotizacionItem>(
    index: number,
    field: K,
    value: CotizacionItem[K],
  ) => {
    setItems((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const subtotal = items.reduce(
    (acc, item) => acc + (Number(item.cantidad) || 0) * (Number(item.precioUnitario) || 0),
    0,
  );
  const iva = subtotal * 0.16;
  const granTotal = subtotal + iva;

  const handleExportExcel = async () => {
    try {
      setIsExporting(true);
      setExportError(null);
      const data: CotizacionData = {
        cliente,
        obra,
        ubicacion,
        descripcionTrabajos,
        consecutivo,
        fecha,
        items,
      };
      await exportCotizacionExcel(data);
    } catch {
      setExportError(t('cotizador.exportError'));
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      <Dialog
        open={isOpen}
        onClose={isExporting ? undefined : onClose}
        maxWidth="md"
        fullWidth
        sx={{
          '& .MuiBackdrop-root': {
            bgcolor: 'rgba(4, 20, 39, 0.78)',
            backdropFilter: 'blur(4px)',
          },
          '& .MuiDialog-paper': {
            borderRadius: '4px',
            overflow: 'hidden',
            border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
          },
        }}
      >
        <Box aria-hidden="true" sx={{ height: 3, bgcolor: MIT_COLORS.crimson }} />
        <Box
          sx={{
            px: { xs: 2.5, sm: 3.5 },
            py: 2.25,
            bgcolor: MIT_COLORS.navy,
            color: MIT_COLORS.white,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: '0.74rem',
                fontWeight: 600,
                color: MIT_COLORS.crimsonBright,
                letterSpacing: '0.04em',
              }}
            >
              {t('cotizador.badge')}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.35 }}>
              <BoltRoundedIcon sx={{ color: MIT_COLORS.crimsonBright, fontSize: 22 }} aria-hidden="true" />
              <Typography
                variant="h6"
                sx={{ fontFamily: MIT_FONTS.display, fontWeight: 700, color: MIT_COLORS.white }}
              >
                {t('cotizador.title')}
              </Typography>
            </Box>
          </Box>
          <IconButton
            onClick={onClose}
            aria-label={t('cotizador.closeAria')}
            sx={{
              color: MIT_COLORS.white,
              border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
              borderRadius: '4px',
              width: 38,
              height: 38,
              '&:hover': { bgcolor: MIT_COLORS.crimson, borderColor: MIT_COLORS.crimson },
            }}
          >
            <CloseRoundedIcon fontSize="small" />
          </IconButton>
        </Box>

        <DialogContent
          sx={{
            p: { xs: 2, sm: 3 },
            bgcolor: MIT_COLORS.mineral,
            display: 'flex',
            flexDirection: 'column',
            gap: 2.5,
          }}
        >
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              bgcolor: MIT_COLORS.white,
              border: `1px solid ${MIT_COLORS.border}`,
              borderRadius: '4px',
            }}
          >
            <Typography
              sx={{
                fontFamily: MIT_FONTS.display,
                fontWeight: 700,
                color: MIT_COLORS.ink,
                mb: 2,
              }}
            >
              {t('cotizador.section1Title')}
            </Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  size="small"
                  fullWidth
                  label={t('cotizador.clientLabel')}
                  placeholder={t('cotizador.clientPlaceholder')}
                  value={cliente}
                  onChange={(e) => setCliente(e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  size="small"
                  fullWidth
                  label={t('cotizador.workLabel')}
                  placeholder={t('cotizador.workPlaceholder')}
                  value={obra}
                  onChange={(e) => setObra(e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  size="small"
                  fullWidth
                  label={t('cotizador.locationLabel')}
                  placeholder={t('cotizador.locationPlaceholder')}
                  value={ubicacion}
                  onChange={(e) => setUbicacion(e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  size="small"
                  fullWidth
                  label={t('cotizador.folioLabel')}
                  placeholder={t('cotizador.folioPlaceholder')}
                  value={consecutivo}
                  onChange={(e) => setConsecutivo(e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  size="small"
                  fullWidth
                  label={t('cotizador.generalDescLabel')}
                  placeholder={t('cotizador.generalDescPlaceholder')}
                  value={descripcionTrabajos}
                  onChange={(e) => setDescripcionTrabajos(e.target.value)}
                />
              </Grid>
            </Grid>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              bgcolor: MIT_COLORS.white,
              border: `1px solid ${MIT_COLORS.border}`,
              borderRadius: '4px',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 1.5,
                mb: 2,
              }}
            >
              <Typography sx={{ fontFamily: MIT_FONTS.display, fontWeight: 700, color: MIT_COLORS.ink }}>
                {t('cotizador.section2Title')}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', width: { xs: '100%', sm: 'auto' } }}>
                <TextField
                  select
                  size="small"
                  value=""
                  aria-label={t('cotizador.addPresetPlaceholder')}
                  onChange={(e) => {
                    if (e.target.value !== '') {
                      handleAddItem(Number(e.target.value));
                    }
                  }}
                  slotProps={{
                    select: { displayEmpty: true },
                  }}
                  sx={{ width: { xs: '100%', sm: 240 }, maxWidth: '100%' }}
                >
                  <MenuItem value="" disabled>
                    {t('cotizador.addPresetPlaceholder')}
                  </MenuItem>
                  {PRESET_CATALOGO.map((cat, idx) => (
                    <MenuItem key={cat.clave} value={idx}>
                      [{cat.clave}] {cat.concepto.substring(0, 42)}… (${cat.precioUnitario})
                    </MenuItem>
                  ))}
                </TextField>

                <MuiButton
                  size="small"
                  variant="outlined"
                  startIcon={<AddRoundedIcon aria-hidden="true" />}
                  onClick={() => handleAddItem()}
                  sx={{
                    borderColor: MIT_COLORS.navy,
                    color: MIT_COLORS.navy,
                    fontWeight: 600,
                    '&:hover': { bgcolor: MIT_COLORS.navy, color: MIT_COLORS.white },
                  }}
                >
                  {t('cotizador.addBlankRow')}
                </MuiButton>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {items.map((item, idx) => {
                const itemImporte =
                  (Number(item.cantidad) || 0) * (Number(item.precioUnitario) || 0);

                return (
                  <Box
                    key={idx}
                    sx={{
                      p: 1.5,
                      bgcolor: MIT_COLORS.mineral,
                      border: `1px solid ${MIT_COLORS.border}`,
                      borderRadius: '4px',
                    }}
                  >
                    <Grid container spacing={1.25} sx={{ alignItems: 'center' }}>
                      <Grid size={{ xs: 4, sm: 1.5 }}>
                        <TextField
                          size="small"
                          fullWidth
                          label={t('cotizador.colCode')}
                          value={item.clave}
                          onChange={(e) => handleItemChange(idx, 'clave', e.target.value)}
                        />
                      </Grid>
                      <Grid size={{ xs: 8, sm: 4 }}>
                        <TextField
                          size="small"
                          fullWidth
                          label={t('cotizador.colConcept')}
                          value={item.concepto}
                          onChange={(e) => handleItemChange(idx, 'concepto', e.target.value)}
                        />
                      </Grid>
                      <Grid size={{ xs: 4, sm: 1.5 }}>
                        <TextField
                          size="small"
                          fullWidth
                          label={t('cotizador.colUnit')}
                          value={item.unidad}
                          onChange={(e) => handleItemChange(idx, 'unidad', e.target.value)}
                        />
                      </Grid>
                      <Grid size={{ xs: 4, sm: 1.3 }}>
                        <TextField
                          size="small"
                          fullWidth
                          type="number"
                          label={t('cotizador.colQty')}
                          value={item.cantidad}
                          onChange={(e) =>
                            handleItemChange(idx, 'cantidad', parseFloat(e.target.value) || 0)
                          }
                        />
                      </Grid>
                      <Grid size={{ xs: 4, sm: 1.7 }}>
                        <TextField
                          size="small"
                          fullWidth
                          type="number"
                          label={t('cotizador.colUnitPrice')}
                          value={item.precioUnitario}
                          onChange={(e) =>
                            handleItemChange(idx, 'precioUnitario', parseFloat(e.target.value) || 0)
                          }
                        />
                      </Grid>
                      <Grid size={{ xs: 9, sm: 1.4 }}>
                        <Box
                          sx={{
                            px: 1,
                            py: 1,
                            bgcolor: MIT_COLORS.white,
                            border: `1px solid ${MIT_COLORS.border}`,
                            borderRadius: '4px',
                            textAlign: 'right',
                            fontWeight: 700,
                            fontSize: '0.84rem',
                            color: MIT_COLORS.ink,
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          $
                          {itemImporte.toLocaleString('en-US', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 3, sm: 0.6 }} sx={{ textAlign: 'center' }}>
                        <IconButton
                          size="small"
                          onClick={() => handleRemoveItem(idx)}
                          disabled={items.length <= 1}
                          aria-label={t('cotizador.removeRowTitle')}
                          title={t('cotizador.removeRowTitle')}
                          sx={{
                            color: MIT_COLORS.crimson,
                            '&.Mui-disabled': { opacity: 0.35 },
                          }}
                        >
                          <DeleteOutlineRoundedIcon fontSize="small" />
                        </IconButton>
                      </Grid>
                    </Grid>
                  </Box>
                );
              })}
            </Box>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              bgcolor: MIT_COLORS.navy,
              color: MIT_COLORS.textOnDark,
              borderRadius: '4px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 2.5,
            }}
          >
            <Box sx={{ flex: 1, minWidth: { xs: '100%', sm: 220 } }}>
              <Typography sx={{ fontSize: '0.76rem', color: MIT_COLORS.textOnDarkMuted, fontWeight: 600 }}>
                {t('cotizador.amountInWords')}
              </Typography>
              <Typography sx={{ mt: 0.5, fontSize: '0.92rem', color: MIT_COLORS.white, fontWeight: 600 }}>
                {numeroALetras(granTotal)}
              </Typography>
            </Box>

            <Box
              sx={{
                width: { xs: '100%', sm: 'auto' },
                minWidth: { xs: '100%', sm: 240 },
                display: 'flex',
                flexDirection: 'column',
                gap: 0.6,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: MIT_COLORS.textOnDarkMuted }}>
                <span>{t('cotizador.subtotal')}</span>
                <strong>
                  $
                  {subtotal.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </strong>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: MIT_COLORS.textOnDarkMuted }}>
                <span>{t('cotizador.vat')}</span>
                <strong>
                  $
                  {iva.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </strong>
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: MIT_FONTS.display,
                  fontSize: '1.12rem',
                  fontWeight: 700,
                  color: MIT_COLORS.white,
                  borderTop: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                  pt: 1,
                  mt: 0.5,
                }}
              >
                <span>{t('cotizador.grandTotal')}</span>
                <span>
                  $
                  {granTotal.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </Box>
            </Box>
          </Paper>
        </DialogContent>

        <DialogActions
          sx={{
            px: { xs: 2.5, sm: 3.5 },
            py: 2,
            bgcolor: MIT_COLORS.white,
            borderTop: `1px solid ${MIT_COLORS.border}`,
            gap: 1.25,
          }}
        >
          <MuiButton
            variant="outlined"
            onClick={onClose}
            disabled={isExporting}
            sx={{
              borderColor: MIT_COLORS.borderStrong,
              color: MIT_COLORS.ink,
              '&:hover': { borderColor: MIT_COLORS.navy, bgcolor: MIT_COLORS.mineral },
            }}
          >
            {t('common.close')}
          </MuiButton>
          <MuiButton
            variant="contained"
            startIcon={<DescriptionRoundedIcon aria-hidden="true" />}
            onClick={() => void handleExportExcel()}
            disabled={isExporting}
            sx={{
              bgcolor: MIT_COLORS.cobalt,
              color: MIT_COLORS.white,
              fontWeight: 600,
              px: 2.5,
              '&:hover': { bgcolor: MIT_COLORS.cobaltDark },
            }}
          >
            {isExporting ? t('cotizador.exporting') : t('cotizador.downloadBtn')}
          </MuiButton>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(exportError)}
        autoHideDuration={4000}
        onClose={() => setExportError(null)}
      >
        <Alert severity="error" variant="filled" onClose={() => setExportError(null)}>
          {exportError}
        </Alert>
      </Snackbar>
    </>
  );
};

export default CotizadorElectricidadModal;
