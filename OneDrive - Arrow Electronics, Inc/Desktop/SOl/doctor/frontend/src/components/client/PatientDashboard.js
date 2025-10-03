import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Button,
  Box,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Snackbar,
  AppBar,
  Toolbar,
  IconButton,
  CircularProgress,
  Divider
} from '@mui/material';
import {
  CalendarMonth as CalendarIcon,
  Logout as LogoutIcon,
  EventAvailable as EventIcon,
  AccessTime as TimeIcon
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import availabilityService from '../../services/availabilityService';
import calendarService from '../../services/calendarService';
import appointmentService from '../../services/appointmentService';

const PatientDashboard = () => {
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [appointmentTypes, setAppointmentTypes] = useState([]);
  const [selectedType, setSelectedType] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
  const [patientInfo, setPatientInfo] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    reason: '',
    notes: ''
  });
  const [myAppointments, setMyAppointments] = useState([]);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    if (user) {
      initializeDashboard();
    }
  }, [user]);

  const initializeDashboard = async () => {
    try {
      setLoading(true);
      await loadDoctors();
      await loadMyAppointments();
    } catch (error) {
      console.error('Dashboard init error:', error);
      showSnackbar('Error loading dashboard', 'error');
    } finally {
      setLoading(false);
    }
  };

  const loadDoctors = async () => {
    try {
      const { doctors: allDoctors } = await availabilityService.getAllDoctors();
      setDoctors(allDoctors);
    } catch (error) {
      console.error('Load doctors error:', error);
    }
  };

  const loadMyAppointments = async () => {
    try {
      const { appointments } = await appointmentService.getAppointments();
      setMyAppointments(appointments);
    } catch (error) {
      console.error('Load appointments error:', error);
    }
  };

  const handleDoctorChange = async (e) => {
    const doctorId = e.target.value;
    setSelectedDoctor(doctorId);
    setSelectedDate('');
    setSelectedType('');
    setAvailableSlots([]);

    if (doctorId) {
      try {
        // Load doctor's appointment types
        const { availability } = await availabilityService.getAvailability(doctorId);
        setAppointmentTypes(availability.appointmentTypes || []);
      } catch (error) {
        console.error('Load appointment types error:', error);
        showSnackbar('Error loading appointment types', 'error');
      }
    }
  };

  const handleSearchSlots = async () => {
    if (!selectedDoctor || !selectedDate) {
      showSnackbar('Please select doctor and date', 'warning');
      return;
    }

    try {
      setLoading(true);
      // Use UTC to match backend slot times
      const startDate = new Date(selectedDate + 'T00:00:00.000Z');
      const endDate = new Date(selectedDate + 'T23:59:59.999Z');

      const { slots } = await calendarService.getAvailableSlots(
        selectedDoctor,
        startDate.toISOString(),
        endDate.toISOString()
      );

      // Filter by appointment type if selected
      let filteredSlots = slots.filter(slot => slot.isAvailable);
      if (selectedType) {
        filteredSlots = filteredSlots.filter(slot =>
          slot.type === selectedType || slot.appointmentType?._id === selectedType
        );
      }

      setAvailableSlots(filteredSlots);

      if (filteredSlots.length === 0) {
        showSnackbar('No available slots for selected date and type', 'info');
      }
    } catch (error) {
      console.error('Search slots error:', error);
      showSnackbar('Error loading available slots', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
    setOpenConfirmDialog(true);
  };

  const handleBookAppointment = async () => {
    if (!patientInfo.phone) {
      showSnackbar('Phone number is required', 'warning');
      return;
    }

    try {
      await calendarService.bookSlot(selectedSlot._id, {
        patientName: patientInfo.name,
        patientEmail: patientInfo.email,
        patientPhone: patientInfo.phone,
        reasonForVisit: patientInfo.reason,
        notes: patientInfo.notes
      });

      setOpenConfirmDialog(false);
      setSelectedSlot(null);
      setPatientInfo({ ...patientInfo, phone: '', reason: '', notes: '' });

      showSnackbar('Appointment booked successfully!', 'success');

      // Refresh data
      await handleSearchSlots();
      await loadMyAppointments();
    } catch (error) {
      console.error('Book appointment error:', error);
      showSnackbar(error.response?.data?.message || 'Failed to book appointment', 'error');
    }
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    const colors = {
      scheduled: 'primary',
      confirmed: 'success',
      cancelled: 'error',
      completed: 'default',
      'no-show': 'warning'
    };
    return colors[status] || 'default';
  };

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  if (loading && doctors.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* App Bar */}
      <AppBar
        position="static"
        elevation={0}
        sx={{
          background: 'linear-gradient(135deg, #14B8A6 0%, #06B6D4 100%)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <Toolbar sx={{ py: 1 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 48,
              height: 48,
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(10px)',
              mr: 2,
            }}
          >
            <CalendarIcon sx={{ color: 'white' }} />
          </Box>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" component="div" sx={{ fontWeight: 700, color: 'white' }}>
              {user?.name}
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
              Patient Dashboard
            </Typography>
          </Box>
          <IconButton
            color="inherit"
            onClick={logout}
            sx={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(10px)',
              '&:hover': {
                background: 'rgba(255, 255, 255, 0.25)',
              },
            }}
          >
            <LogoutIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        <Grid container spacing={4}>
          {/* Booking Section */}
          <Grid item xs={12}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                background: 'linear-gradient(135deg, #FFFFFF 0%, #F0FDFA 100%)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    background: 'linear-gradient(135deg, #14B8A6 0%, #06B6D4 100%)',
                    mr: 2,
                  }}
                >
                  <EventIcon sx={{ color: 'white' }} />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  Book an Appointment
                </Typography>
              </Box>
              <Divider sx={{ mb: 4 }} />

              <Grid container spacing={2}>
                {/* Doctor Selection */}
                <Grid item xs={12} md={4}>
                  <FormControl fullWidth>
                    <InputLabel>Select Doctor</InputLabel>
                    <Select
                      value={selectedDoctor}
                      onChange={handleDoctorChange}
                      label="Select Doctor"
                    >
                      {doctors.map((doctor) => (
                        <MenuItem key={doctor._id} value={doctor._id}>
                          Dr. {doctor.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* Date Selection */}
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    type="date"
                    label="Select Date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    inputProps={{ min: getTodayDate() }}
                    disabled={!selectedDoctor}
                  />
                </Grid>

                {/* Appointment Type Selection */}
                <Grid item xs={12} md={4}>
                  <FormControl fullWidth disabled={!selectedDoctor}>
                    <InputLabel>Appointment Type (Optional)</InputLabel>
                    <Select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      label="Appointment Type (Optional)"
                    >
                      <MenuItem value="">All Types</MenuItem>
                      {appointmentTypes.map((type) => (
                        <MenuItem key={type._id} value={type._id}>
                          {type.name} ({type.duration} min)
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* Search Button */}
                <Grid item xs={12}>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={handleSearchSlots}
                    disabled={!selectedDoctor || !selectedDate || loading}
                    startIcon={loading ? <CircularProgress size={20} /> : <EventIcon />}
                    fullWidth
                  >
                    {loading ? 'Searching...' : 'Search Available Slots'}
                  </Button>
                </Grid>
              </Grid>
            </Paper>
          </Grid>

          {/* Available Slots */}
          {availableSlots.length > 0 && (
            <Grid item xs={12}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  background: 'linear-gradient(135deg, #FFFFFF 0%, #EFF6FF 100%)',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
                      mr: 2,
                    }}
                  >
                    <TimeIcon sx={{ color: 'white', fontSize: 20 }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Available Slots ({availableSlots.length})
                  </Typography>
                </Box>
                <Grid container spacing={3}>
                  {availableSlots.map((slot) => (
                    <Grid item xs={12} sm={6} md={4} key={slot._id}>
                      <Card
                        elevation={0}
                        sx={{
                          cursor: 'pointer',
                          border: '2px solid',
                          borderColor: 'divider',
                          borderRadius: 3,
                          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                          '&:hover': {
                            borderColor: 'primary.main',
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 24px rgba(99, 102, 241, 0.15)',
                          },
                        }}
                      >
                        <CardContent sx={{ p: 3 }}>
                          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                            <Chip
                              label={slot.type}
                              size="small"
                              sx={{
                                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                                color: 'white',
                                fontWeight: 600,
                              }}
                            />
                            <Chip
                              label={`${slot.duration} min`}
                              size="small"
                              variant="outlined"
                              sx={{ fontWeight: 600 }}
                            />
                          </Box>
                          <Box display="flex" alignItems="center" mb={2}>
                            <TimeIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                            <Typography variant="body2" fontWeight={600}>
                              {formatTime(slot.startTime)} - {formatTime(slot.endTime)}
                            </Typography>
                          </Box>
                          <Button
                            variant="contained"
                            fullWidth
                            size="medium"
                            onClick={() => handleSlotSelect(slot)}
                            sx={{
                              py: 1.5,
                              fontWeight: 600,
                            }}
                          >
                            Book This Slot
                          </Button>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Paper>
            </Grid>
          )}

          {/* My Appointments */}
          <Grid item xs={12}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                background: 'linear-gradient(135deg, #FFFFFF 0%, #FEF3C7 100%)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
                    mr: 2,
                  }}
                >
                  <EventIcon sx={{ color: 'white', fontSize: 20 }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  My Appointments ({myAppointments.length})
                </Typography>
              </Box>
              <Divider sx={{ mb: 3 }} />
              {myAppointments.length === 0 ? (
                <Alert
                  severity="info"
                  sx={{
                    borderRadius: 2,
                    border: '2px solid',
                    borderColor: 'info.light',
                  }}
                >
                  No appointments yet. Book your first appointment above!
                </Alert>
              ) : (
                <Grid container spacing={3}>
                  {myAppointments.map((appointment) => (
                    <Grid item xs={12} md={6} key={appointment._id}>
                      <Card
                        elevation={0}
                        sx={{
                          border: '2px solid',
                          borderColor: 'divider',
                          borderRadius: 3,
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            borderColor: 'warning.main',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 8px 16px rgba(245, 158, 11, 0.15)',
                          },
                        }}
                      >
                        <CardContent sx={{ p: 3 }}>
                          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                            <Typography variant="h6" fontWeight={700}>
                              Dr. {appointment.doctor?.name}
                            </Typography>
                            <Chip
                              label={appointment.status}
                              color={getStatusColor(appointment.status)}
                              size="small"
                              sx={{ fontWeight: 600 }}
                            />
                          </Box>
                          <Box sx={{ mb: 1 }}>
                            <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                              <CalendarIcon sx={{ fontSize: 16, mr: 1 }} />
                              <strong>Date:</strong>&nbsp;{formatDateTime(appointment.slot?.startTime)}
                            </Typography>
                          </Box>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            <strong>Type:</strong> {appointment.slot?.type}
                          </Typography>
                          {appointment.reasonForVisit && (
                            <Typography variant="body2" color="text.secondary">
                              <strong>Reason:</strong> {appointment.reasonForVisit}
                            </Typography>
                          )}
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* Booking Confirmation Dialog */}
      <Dialog open={openConfirmDialog} onClose={() => setOpenConfirmDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Confirm Appointment Booking</DialogTitle>
        <DialogContent>
          {selectedSlot && (
            <Box>
              <Alert severity="info" sx={{ mb: 2 }}>
                <Typography variant="body2">
                  <strong>Doctor:</strong> Dr. {doctors.find(d => d._id === selectedDoctor)?.name}
                  <br />
                  <strong>Date & Time:</strong> {formatDateTime(selectedSlot.startTime)}
                  <br />
                  <strong>Duration:</strong> {selectedSlot.duration} minutes
                  <br />
                  <strong>Type:</strong> {selectedSlot.type}
                </Typography>
              </Alert>

              <TextField
                fullWidth
                label="Your Name"
                value={patientInfo.name}
                onChange={(e) => setPatientInfo({ ...patientInfo, name: e.target.value })}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={patientInfo.email}
                onChange={(e) => setPatientInfo({ ...patientInfo, email: e.target.value })}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Phone Number"
                value={patientInfo.phone}
                onChange={(e) => setPatientInfo({ ...patientInfo, phone: e.target.value })}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Reason for Visit"
                value={patientInfo.reason}
                onChange={(e) => setPatientInfo({ ...patientInfo, reason: e.target.value })}
                margin="normal"
              />
              <TextField
                fullWidth
                label="Additional Notes"
                value={patientInfo.notes}
                onChange={(e) => setPatientInfo({ ...patientInfo, notes: e.target.value })}
                margin="normal"
                multiline
                rows={2}
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenConfirmDialog(false)}>Cancel</Button>
          <Button onClick={handleBookAppointment} variant="contained" color="primary">
            Confirm Booking
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default PatientDashboard;