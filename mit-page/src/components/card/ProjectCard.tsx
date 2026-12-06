import React from 'react';
import { Box, Card as MuiCard, Typography } from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';

interface ProjectCardProps {
  title: string;
  img: string;
  onClick?: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, img, onClick }) => (
  <MuiCard
    elevation={0}
    onClick={onClick}
    sx={{
      position: 'relative',
      borderRadius: 3,
      overflow: 'hidden',
      aspectRatio: '4 / 3',
      cursor: onClick ? 'pointer' : 'default',
      bgcolor: '#0F172A',
      '&:hover .project-card-img': {
        transform: 'scale(1.08)',
      },
      '&:hover .project-card-overlay': {
        opacity: 1,
      },
      '&:hover .project-card-title': {
        transform: 'translateY(0)',
      },
    }}
  >
    <Box
      component="img"
      className="project-card-img"
      src={img}
      alt={title}
      loading="lazy"
      sx={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'transform 0.45s ease',
      }}
    />
    <Box
      className="project-card-overlay"
      sx={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.82) 100%)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        p: 2.5,
        opacity: { xs: 1, md: 0 },
        transition: 'opacity 0.3s ease',
      }}
    >
      <Typography
        className="project-card-title"
        sx={{
          color: '#FFFFFF',
          fontSize: '1.15rem',
          fontWeight: 700,
          transform: { xs: 'none', md: 'translateY(14px)' },
          transition: 'transform 0.3s ease',
        }}
      >
        {title}
      </Typography>
      <AddRoundedIcon sx={{ color: '#FFFFFF', fontSize: 26, flexShrink: 0 }} />
    </Box>
  </MuiCard>
);

export default ProjectCard;
