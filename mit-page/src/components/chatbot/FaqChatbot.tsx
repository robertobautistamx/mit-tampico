import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Button as MuiButton,
  IconButton,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import AcUnitRoundedIcon from '@mui/icons-material/AcUnitRounded';
import ComputerRoundedIcon from '@mui/icons-material/ComputerRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useAppTranslation } from '../../i18n/translate';
import type { Message } from '../../interfaces/chatbot/chatbot';
import { normalizeText } from '../../utils/textUtils';
import { getFaqKnowledgeBase } from '../../constants/faqKnowledgeBase';
import { CONTACT_INFO, MIT_COLORS, MIT_FONTS, MIT_MOTION } from '../../theme/tokens';

interface FaqChatbotProps {
  onOpenCotizador?: () => void;
}

const FaqChatbot: React.FC<FaqChatbotProps> = ({ onOpenCotizador }) => {
  const { t, i18n } = useAppTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) => {
      const greetingText = t('chatbot.welcome');
      if (prev.length === 0) {
        return [
          {
            id: 'welcome',
            sender: 'bot',
            text: greetingText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ];
      }
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [{ ...prev[0], text: greetingText }];
      }
      return prev;
    });
  }, [t, i18n.language]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen]);

  const addBotResponse = (text: string, isCotizador?: boolean, isWhatsApp?: boolean) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg: Message = {
      id: `${Date.now()}-bot`,
      sender: 'bot',
      text,
      timestamp: time,
    };

    if (isCotizador && onOpenCotizador) {
      newMsg.quickActions = [
        {
          label: t('chatbot.openCotizadorAction'),
          action: () => {
            setIsOpen(false);
            onOpenCotizador();
          },
        },
      ];
    } else if (isWhatsApp) {
      newMsg.quickActions = [
        {
          label: t('chatbot.chatPhone1'),
          action: () => window.open(CONTACT_INFO.phone1Wa, '_blank', 'noopener,noreferrer'),
        },
        {
          label: t('chatbot.chatPhone2'),
          action: () => window.open(CONTACT_INFO.phone2Wa, '_blank', 'noopener,noreferrer'),
        },
      ];
    }

    setMessages((prev) => [...prev, newMsg]);
  };

  const handleSendMessage = (customText?: string) => {
    const textToSend = (customText ?? inputText).trim();
    if (!textToSend) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: Message = {
      id: `${Date.now()}-user`,
      sender: 'user',
      text: textToSend,
      timestamp: time,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputText('');

    window.setTimeout(() => {
      const normalizedQuery = normalizeText(textToSend);
      const kb = getFaqKnowledgeBase(i18n.language);
      const match = kb.find((faq) =>
        faq.keywords.some((k) => normalizedQuery.includes(normalizeText(k))),
      );

      if (match) {
        addBotResponse(match.answer, match.isCotizador, match.isWhatsApp);
      } else {
        addBotResponse(t('chatbot.fallbackAnswer'), false, true);
      }
    }, 260);
  };

  const quickChips = [
    {
      icon: <BoltRoundedIcon sx={{ fontSize: 16, color: MIT_COLORS.crimson }} aria-hidden="true" />,
      label: t('chatbot.chipQuoteLabel'),
      query: t('chatbot.chipQuoteQuery'),
    },
    {
      icon: <PhoneRoundedIcon sx={{ fontSize: 16, color: MIT_COLORS.cobalt }} aria-hidden="true" />,
      label: t('chatbot.chipScheduleLabel'),
      query: t('chatbot.chipScheduleQuery'),
    },
    {
      icon: <AcUnitRoundedIcon sx={{ fontSize: 16, color: MIT_COLORS.cobalt }} aria-hidden="true" />,
      label: t('chatbot.chipAcLabel'),
      query: t('chatbot.chipAcQuery'),
    },
    {
      icon: <ComputerRoundedIcon sx={{ fontSize: 16, color: MIT_COLORS.navy }} aria-hidden="true" />,
      label: t('chatbot.chipItLabel'),
      query: t('chatbot.chipItQuery'),
    },
    {
      icon: <PlaceRoundedIcon sx={{ fontSize: 16, color: MIT_COLORS.crimson }} aria-hidden="true" />,
      label: t('chatbot.chipCitiesLabel'),
      query: t('chatbot.chipCitiesQuery'),
    },
    {
      icon: <WhatsAppIcon sx={{ fontSize: 16, color: MIT_COLORS.whatsapp }} aria-hidden="true" />,
      label: t('chatbot.chipWaLabel'),
      query: t('chatbot.chipWaQuery'),
    },
  ];

  return (
    <>
      {!isOpen && (
        <Box
          sx={{
            position: 'fixed',
            bottom: { xs: 16, sm: 24 },
            right: { xs: 16, sm: 24 },
            zIndex: 1350,
          }}
        >
          <MuiButton
            onClick={() => setIsOpen(true)}
            aria-label={t('chatbot.openAria')}
            sx={{
              minWidth: { xs: 52, sm: 'auto' },
              height: { xs: 52, sm: 50 },
              px: { xs: 0, sm: 2.25 },
              borderRadius: '4px',
              bgcolor: MIT_COLORS.navy,
              color: MIT_COLORS.white,
              border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
              boxShadow: '0 12px 28px rgba(4, 20, 39, 0.32)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.25,
              transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
              '&:hover': {
                bgcolor: MIT_COLORS.cobalt,
                transform: 'translateY(-2px)',
              },
            }}
          >
            <ChatBubbleOutlineRoundedIcon sx={{ fontSize: 20 }} aria-hidden="true" />
            <Typography
              component="span"
              sx={{
                display: { xs: 'none', sm: 'inline' },
                fontFamily: MIT_FONTS.display,
                fontSize: '0.88rem',
                fontWeight: 600,
              }}
            >
              {t('chatbot.assistantName')}
            </Typography>
            <Box
              aria-hidden="true"
              sx={{
                position: { xs: 'absolute', sm: 'static' },
                top: 8,
                right: 8,
                width: 8,
                height: 8,
                bgcolor: MIT_COLORS.crimsonBright,
                borderRadius: '50%',
              }}
            />
          </MuiButton>
        </Box>
      )}

      {isOpen && (
        <Paper
          role="dialog"
          aria-label={t('chatbot.assistantName')}
          elevation={0}
          sx={{
            position: 'fixed',
            bottom: { xs: 12, sm: 20 },
            right: { xs: 12, sm: 20 },
            width: 400,
            maxWidth: 'calc(100vw - 24px)',
            height: 560,
            maxHeight: 'calc(100vh - 32px)',
            bgcolor: MIT_COLORS.mineral,
            borderRadius: '4px',
            zIndex: 1400,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            border: `1px solid ${MIT_COLORS.borderStrong}`,
            boxShadow: '0 24px 48px rgba(4, 20, 39, 0.28)',
          }}
        >
          <Box aria-hidden="true" sx={{ height: 3, bgcolor: MIT_COLORS.cobalt }} />
          <Box
            sx={{
              bgcolor: MIT_COLORS.navy,
              px: 2.25,
              py: 1.75,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: '4px',
                  bgcolor: 'rgba(255,255,255,0.1)',
                  border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: MIT_COLORS.white,
                }}
              >
                <SupportAgentRoundedIcon fontSize="small" aria-hidden="true" />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontFamily: MIT_FONTS.display,
                    fontSize: '0.96rem',
                    fontWeight: 700,
                    color: MIT_COLORS.white,
                  }}
                >
                  {t('chatbot.assistantName')}
                </Typography>
                <Typography sx={{ fontSize: '0.74rem', color: MIT_COLORS.textOnDarkMuted }}>
                  {t('chatbot.onlineStatus')}
                </Typography>
              </Box>
            </Box>
            <IconButton
              size="small"
              onClick={() => setIsOpen(false)}
              aria-label={t('chatbot.closeAria')}
              sx={{
                color: MIT_COLORS.white,
                border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                borderRadius: '4px',
                '&:hover': { bgcolor: MIT_COLORS.crimson, borderColor: MIT_COLORS.crimson },
              }}
            >
              <CloseRoundedIcon fontSize="small" />
            </IconButton>
          </Box>

          <Box
            aria-live="polite"
            sx={{ flex: 1, p: 2, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}
          >
            {messages.map((m) => (
              <Box
                key={m.id}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  mb: 1.5,
                }}
              >
                <Box
                  sx={{
                    maxWidth: '88%',
                    px: 1.75,
                    py: 1.25,
                    borderRadius: '4px',
                    bgcolor: m.sender === 'user' ? MIT_COLORS.cobalt : MIT_COLORS.white,
                    color: m.sender === 'user' ? MIT_COLORS.white : MIT_COLORS.ink,
                    border: m.sender === 'user' ? 'none' : `1px solid ${MIT_COLORS.border}`,
                    fontSize: '0.88rem',
                    lineHeight: 1.55,
                    whiteSpace: 'pre-line',
                  }}
                >
                  {m.text}
                </Box>
                <Typography
                  sx={{
                    fontSize: '0.68rem',
                    color: MIT_COLORS.slateLight,
                    mt: 0.4,
                    px: 0.25,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {m.timestamp}
                </Typography>

                {m.quickActions?.map((qa, idx) => (
                  <MuiButton
                    key={idx}
                    size="small"
                    variant="contained"
                    startIcon={<BoltRoundedIcon fontSize="small" aria-hidden="true" />}
                    onClick={qa.action}
                    sx={{
                      mt: 0.75,
                      bgcolor: MIT_COLORS.navy,
                      color: MIT_COLORS.white,
                      '&:hover': { bgcolor: MIT_COLORS.cobalt },
                      borderRadius: '4px',
                      fontWeight: 600,
                      fontSize: '0.8rem',
                    }}
                  >
                    {qa.label}
                  </MuiButton>
                ))}
              </Box>
            ))}

            <Box sx={{ mt: 1.5, pt: 1.5, borderTop: `1px solid ${MIT_COLORS.border}` }}>
              <Typography sx={{ fontSize: '0.76rem', color: MIT_COLORS.slate, fontWeight: 700, mb: 1 }}>
                {t('chatbot.suggestedLabel')}
              </Typography>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                  gap: 0.75,
                }}
              >
                {quickChips.map((chip, idx) => (
                  <MuiButton
                    key={idx}
                    variant="outlined"
                    size="small"
                    startIcon={chip.icon}
                    onClick={() => handleSendMessage(chip.query)}
                    sx={{
                      justifyContent: 'flex-start',
                      textAlign: 'left',
                      bgcolor: MIT_COLORS.white,
                      borderColor: MIT_COLORS.border,
                      color: MIT_COLORS.ink,
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      py: 0.8,
                      px: 1,
                      lineHeight: 1.25,
                      borderRadius: '4px',
                      '&:hover': {
                        bgcolor: MIT_COLORS.cobaltSoft,
                        borderColor: MIT_COLORS.cobalt,
                      },
                    }}
                  >
                    {chip.label}
                  </MuiButton>
                ))}
              </Box>
            </Box>

            <div ref={messagesEndRef} />
          </Box>

          <Box
            component="form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            sx={{
              p: 1.5,
              bgcolor: MIT_COLORS.white,
              borderTop: `1px solid ${MIT_COLORS.border}`,
              display: 'flex',
              gap: 1,
              alignItems: 'center',
            }}
          >
            <TextField
              size="small"
              fullWidth
              aria-label={t('chatbot.inputPlaceholder')}
              placeholder={t('chatbot.inputPlaceholder')}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <IconButton
              type="submit"
              aria-label={t('chatbot.sendTitle')}
              title={t('chatbot.sendTitle')}
              sx={{
                bgcolor: MIT_COLORS.cobalt,
                color: MIT_COLORS.white,
                borderRadius: '4px',
                width: 40,
                height: 40,
                '&:hover': { bgcolor: MIT_COLORS.cobaltDark },
              }}
            >
              <SendRoundedIcon fontSize="small" />
            </IconButton>
          </Box>
        </Paper>
      )}
    </>
  );
};

export default FaqChatbot;
