import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Button as MuiButton,
  Fab,
  IconButton,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';
import SmartToyRoundedIcon from '@mui/icons-material/SmartToyRounded';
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
          action: () => window.open('https://wa.me/528331474478', '_blank'),
        },
        {
          label: t('chatbot.chatPhone2'),
          action: () => window.open('https://wa.me/528333821860', '_blank'),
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

    setTimeout(() => {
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
    }, 300);
  };

  const quickChips = [
    {
      icon: <BoltRoundedIcon sx={{ fontSize: 16, color: '#D97706' }} />,
      label: t('chatbot.chipQuoteLabel'),
      query: t('chatbot.chipQuoteQuery'),
    },
    {
      icon: <PhoneRoundedIcon sx={{ fontSize: 16, color: '#2563EB' }} />,
      label: t('chatbot.chipScheduleLabel'),
      query: t('chatbot.chipScheduleQuery'),
    },
    {
      icon: <AcUnitRoundedIcon sx={{ fontSize: 16, color: '#0284C7' }} />,
      label: t('chatbot.chipAcLabel'),
      query: t('chatbot.chipAcQuery'),
    },
    {
      icon: <ComputerRoundedIcon sx={{ fontSize: 16, color: '#7C3AED' }} />,
      label: t('chatbot.chipItLabel'),
      query: t('chatbot.chipItQuery'),
    },
    {
      icon: <PlaceRoundedIcon sx={{ fontSize: 16, color: '#DC2626' }} />,
      label: t('chatbot.chipCitiesLabel'),
      query: t('chatbot.chipCitiesQuery'),
    },
    {
      icon: <WhatsAppIcon sx={{ fontSize: 16, color: '#16A34A' }} />,
      label: t('chatbot.chipWaLabel'),
      query: t('chatbot.chipWaQuery'),
    },
  ];

  return (
    <>
      {!isOpen && (
        <Box sx={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1350 }}>
          <Fab
            color="primary"
            onClick={() => setIsOpen(true)}
            aria-label={t('chatbot.openAria')}
            sx={{
              width: 62,
              height: 62,
              boxShadow: '0 10px 25px rgba(37, 99, 235, 0.45)',
              position: 'relative',
            }}
          >
            <ChatBubbleOutlineRoundedIcon />
            <Box
              sx={{
                position: 'absolute',
                top: 4,
                right: 4,
                width: 13,
                height: 13,
                bgcolor: '#10B981',
                border: '2px solid #FFFFFF',
                borderRadius: '50%',
              }}
            />
          </Fab>
        </Box>
      )}

      {isOpen && (
        <Paper
          elevation={12}
          sx={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            width: 420,
            maxWidth: 'calc(100vw - 32px)',
            height: 580,
            maxHeight: 'calc(100vh - 40px)',
            bgcolor: '#F8FAFC',
            borderRadius: 4,
            zIndex: 1400,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            border: '1px solid #CBD5E1',
          }}
        >
          <Box
            sx={{
              bgcolor: '#1E3A8A',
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
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  bgcolor: 'rgba(255,255,255,0.18)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                }}
              >
                <SmartToyRoundedIcon />
              </Box>
              <Box>
                <Typography sx={{ fontSize: '1rem', fontWeight: 800, color: '#FFFFFF' }}>
                  {t('chatbot.assistantName')}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                  <Box sx={{ width: 7, height: 7, bgcolor: '#10B981', borderRadius: '50%' }} />
                  <Typography sx={{ fontSize: '0.75rem', color: '#93C5FD' }}>
                    {t('chatbot.onlineStatus')}
                  </Typography>
                </Box>
              </Box>
            </Box>
            <IconButton
              size="small"
              onClick={() => setIsOpen(false)}
              aria-label={t('chatbot.closeAria')}
              sx={{ color: '#FFFFFF' }}
            >
              <CloseRoundedIcon />
            </IconButton>
          </Box>

          <Box sx={{ flex: 1, p: 2, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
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
                    maxWidth: '86%',
                    px: 1.75,
                    py: 1.25,
                    borderRadius:
                      m.sender === 'user' ? '16px 16px 2px 16px' : '16px 16px 16px 2px',
                    bgcolor: m.sender === 'user' ? '#2563EB' : '#FFFFFF',
                    color: m.sender === 'user' ? '#FFFFFF' : '#1E293B',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
                    fontSize: '0.9rem',
                    lineHeight: 1.5,
                    whiteSpace: 'pre-line',
                  }}
                >
                  {m.text}
                </Box>
                <Typography sx={{ fontSize: '0.68rem', color: '#94A3B8', mt: 0.4, px: 0.5 }}>
                  {m.timestamp}
                </Typography>

                {m.quickActions?.map((qa, idx) => (
                  <MuiButton
                    key={idx}
                    size="small"
                    variant="contained"
                    startIcon={<BoltRoundedIcon fontSize="small" />}
                    onClick={qa.action}
                    sx={{
                      mt: 0.75,
                      bgcolor: '#1E3A8A',
                      '&:hover': { bgcolor: '#172554' },
                      borderRadius: 2,
                      fontWeight: 700,
                      fontSize: '0.8rem',
                    }}
                  >
                    {qa.label}
                  </MuiButton>
                ))}
              </Box>
            ))}

            <Box sx={{ mt: 1.5, pt: 1.25, borderTop: '1px dashed #CBD5E1' }}>
              <Typography sx={{ fontSize: '0.76rem', color: '#475569', fontWeight: 700, mb: 1 }}>
                {t('chatbot.suggestedLabel')}
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 0.75 }}>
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
                      bgcolor: '#FFFFFF',
                      borderColor: '#CBD5E1',
                      color: '#1E293B',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      py: 0.75,
                      px: 1,
                      lineHeight: 1.25,
                      '&:hover': {
                        bgcolor: '#EFF6FF',
                        borderColor: '#3B82F6',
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
              bgcolor: '#FFFFFF',
              borderTop: '1px solid #E2E8F0',
              display: 'flex',
              gap: 1,
              alignItems: 'center',
            }}
          >
            <TextField
              size="small"
              fullWidth
              placeholder={t('chatbot.inputPlaceholder')}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 6,
                },
              }}
            />
            <IconButton
              type="submit"
              color="primary"
              title={t('chatbot.sendTitle')}
              sx={{
                bgcolor: '#2563EB',
                color: '#FFFFFF',
                '&:hover': { bgcolor: '#1D4ED8' },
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
