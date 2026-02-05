// ReusableDialog.jsx
import React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

const ReusableDialog = ({
  open,
  onClose,
  title,
  type = 'confirm', // 'confirm', 'carOut', 'changeLicence'
  content,
  fields = [],
  actions = [],
  primaryButtonProps = {},
  secondaryButtonProps = {},
}) => {
  const renderFields = () => {
    return fields.map((field, index) => (
      <TextField
        key={index}
        margin="dense"
        label={field.label}
        type={field.type || 'text'}
        fullWidth
        variant="outlined"
        multiline={field.multiline}
        minRows={field.minRows}
        value={field.value}
        onChange={field.onChange}
        error={field.error}
        helperText={field.helperText}
        sx={field.sx}
        autoFocus={index === 0}
      />
    ));
  };

  const renderActions = () => {
    if (actions.length > 0) {
      return actions.map((action, index) => (
        <Button
          key={index}
          variant={action.variant}
          size="medium"
          onClick={action.onClick}
          sx={action.sx}
          disabled={action.disabled}
        >
          {action.label}
        </Button>
      ));
    }

    // Default actions based on type
    switch (type) {
      case 'carOut':
        return (
          <>
            <Button variant="outlined" size="medium" onClick={onClose}>
              ยกเลิก
            </Button>
            <Button
              variant="contained"
              size="medium"
              onClick={primaryButtonProps.onClick}
              sx={{
                backgroundColor: '#d32f2f',
                '&:hover': { backgroundColor: '#b71c1c' }
              }}
            >
              ยืนยัน
            </Button>
          </>
        );
      case 'changeLicence':
        return (
          <>
            <Button variant="outlined" size="medium" onClick={onClose}>
              ยกเลิก
            </Button>
            <Button
              variant="contained"
              size="medium"
              onClick={primaryButtonProps.onClick}
              sx={{
                backgroundColor: '#d32f2f',
                '&:hover': { backgroundColor: '#b71c1c' }
              }}
            >
              ยืนยัน
            </Button>
          </>
        );
      default:
        return (
          <>
            <Button variant="outlined" size="medium" onClick={onClose}>
              ยกเลิก
            </Button>
            <Button variant="contained" size="medium" onClick={primaryButtonProps.onClick}>
              ตกลง
            </Button>
          </>
        );
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{ sx: { padding: 1.5 } }}
    >
      <DialogTitle sx={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
        {title}
      </DialogTitle>

      <DialogContent>
        {content && <div style={{ marginBottom: 16 }}>{content}</div>}
        {renderFields()}
      </DialogContent>

      <DialogActions>
        {renderActions()}
      </DialogActions>
    </Dialog>
  );
};

export default ReusableDialog;