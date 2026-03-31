
import React from 'react';
import { Card, CardContent, Typography, Box, Avatar } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';


const InfoPage = () => {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', bgcolor: '#f5f6fa' }}>
      <Card sx={{ minWidth: 350, maxWidth: 400, boxShadow: 6, borderRadius: 4 }}>
        <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 4 }}>
          <Avatar sx={{ bgcolor: '#1976d2', width: 72, height: 72, mb: 2 }}>
            <PersonIcon sx={{ fontSize: 48 }} />
          </Avatar>
          <Typography variant="h4" component="div" gutterBottom fontWeight={700} color="#1976d2">
            Mahendra Mane
          </Typography>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            Lead Engineer
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" mt={2}>
            <b>Business Address:</b>
          </Typography>
          <Typography variant="body1" color="text.primary">
            123 Main Street, Mumbai, Maharashtra, India
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default InfoPage;
