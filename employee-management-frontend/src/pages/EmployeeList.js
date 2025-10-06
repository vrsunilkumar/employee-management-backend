import React, { useEffect, useState } from 'react';
import { fetchEmployees, createEmployee, updateEmployee } from '../services/employeeService';
import { Container, Typography, Table, TableBody, TableCell, TableHead, TableRow, Paper, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Card, CardContent, Divider, TableContainer, Box } from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: '',
    role: ''
  });
  const [editForm, setEditForm] = useState({ id: '', firstName: '', lastName: '', email: '', department: '', role: '' });

  useEffect(() => {
    fetchEmployees().then(setEmployees);
  }, []);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const newEmp = await createEmployee(form);
    setEmployees([...employees, newEmp]);
    setForm({ firstName: '', lastName: '', email: '', department: '', role: '' });
    handleClose();
  };

  const handleEditOpen = (emp) => {
    setEditForm(emp);
    setEditOpen(true);
  };
  const handleEditClose = () => setEditOpen(false);
  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };
  const handleEditSubmit = async () => {
    const updatedEmp = await updateEmployee(editForm.id, editForm);
    setEmployees(employees.map(emp => emp.id === updatedEmp.id ? updatedEmp : emp));
    setEditOpen(false);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Card elevation={3} sx={{ mb: 4, p: 2 }}>
        <CardContent>
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Typography variant="h4" color="primary" fontWeight={600}>Employee List</Typography>
            <Button variant="contained" color="primary" onClick={handleOpen} sx={{ ml: 2 }}>Add Employee</Button>
          </Box>
          <Divider sx={{ my: 2 }} />
          <TableContainer component={Paper} elevation={2} sx={{ maxHeight: 400 }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ bgcolor: '#757575', color: 'white', fontWeight: 'bold' }}>ID</TableCell>
                  <TableCell sx={{ bgcolor: '#757575', color: 'white', fontWeight: 'bold' }}>First Name</TableCell>
                  <TableCell sx={{ bgcolor: '#757575', color: 'white', fontWeight: 'bold' }}>Last Name</TableCell>
                  <TableCell sx={{ bgcolor: '#757575', color: 'white', fontWeight: 'bold' }}>Email</TableCell>
                  <TableCell sx={{ bgcolor: '#757575', color: 'white', fontWeight: 'bold' }}>Department</TableCell>
                  <TableCell sx={{ bgcolor: '#757575', color: 'white', fontWeight: 'bold' }}>Role</TableCell>
                  <TableCell sx={{ bgcolor: '#757575', color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {employees.map(emp => (
                  <TableRow key={emp.id} hover>
                    <TableCell>{emp.id}</TableCell>
                    <TableCell>{emp.firstName}</TableCell>
                    <TableCell>{emp.lastName}</TableCell>
                    <TableCell>{emp.email}</TableCell>
                    <TableCell>{emp.department}</TableCell>
                    <TableCell>{emp.role}</TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        color="primary"
                        size="small"
                        onClick={() => handleEditOpen(emp)}
                        sx={{ minWidth: 0, p: 1 }}
                      >
                        <EditOutlinedIcon />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
      {/* Add Employee Dialog */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle sx={{ bgcolor: 'primary.main', color: 'white' }}>Add Employee</DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1, minWidth: 350 }}>
            <TextField label="First Name" name="firstName" fullWidth value={form.firstName} onChange={handleChange} variant="outlined" />
            <TextField label="Last Name" name="lastName" fullWidth value={form.lastName} onChange={handleChange} variant="outlined" />
            <TextField label="Email" name="email" fullWidth value={form.email} onChange={handleChange} variant="outlined" />
            <TextField label="Department" name="department" fullWidth value={form.department} onChange={handleChange} variant="outlined" />
            <TextField label="Role" name="role" fullWidth value={form.role} onChange={handleChange} variant="outlined" />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleClose} color="secondary" variant="outlined">Cancel</Button>
          <Button onClick={handleSubmit} variant="contained" color="primary">Add</Button>
        </DialogActions>
      </Dialog>
      {/* Edit Employee Dialog */}
      <Dialog open={editOpen} onClose={handleEditClose}>
        <DialogTitle sx={{ bgcolor: 'primary.main', color: 'white' }}>Edit Employee</DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1, minWidth: 350 }}>
            <TextField label="First Name" name="firstName" fullWidth value={editForm.firstName} onChange={handleEditChange} variant="outlined" />
            <TextField label="Last Name" name="lastName" fullWidth value={editForm.lastName} onChange={handleEditChange} variant="outlined" />
            <TextField label="Email" name="email" fullWidth value={editForm.email} onChange={handleEditChange} variant="outlined" />
            <TextField label="Department" name="department" fullWidth value={editForm.department} onChange={handleEditChange} variant="outlined" />
            <TextField label="Role" name="role" fullWidth value={editForm.role} onChange={handleEditChange} variant="outlined" />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleEditClose} color="secondary" variant="outlined">Cancel</Button>
          <Button onClick={handleEditSubmit} variant="contained" color="primary">Save</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default EmployeeList;
