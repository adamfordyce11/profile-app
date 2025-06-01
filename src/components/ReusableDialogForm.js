import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from '@mui/material';

const ReusableDialogForm = ({
  open,
  title,
  fields,
  values,
  onChange,
  onClose,
  onSubmit,
  submitLabel = 'Save',
  cancelLabel = 'Cancel'
}) => (
  <Dialog open={open} onClose={onClose}>
    <DialogTitle>{title}</DialogTitle>
    <DialogContent>
      {fields.map((field) => (
        <TextField
          key={field.name}
          margin="dense"
          name={field.name}
          label={field.label}
          type={field.type || 'text'}
          fullWidth
          multiline={field.multiline || false}
          rows={field.rows || 1}
          value={values[field.name] || ''}
          onChange={onChange}
          slotProps={field.slotProps}
          autoFocus={field.autoFocus}
        />
      ))}
    </DialogContent>
    <DialogActions>
      <Button onClick={onClose} color="primary">
        {cancelLabel}
      </Button>
      <Button onClick={onSubmit} color="primary">
        {submitLabel}
      </Button>
    </DialogActions>
  </Dialog>
);

export default ReusableDialogForm;