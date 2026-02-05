// useDialog.js
import { useState } from 'react';

export const useDialog = (initialState = false) => {
  const [open, setOpen] = useState(initialState);
  const [dialogConfig, setDialogConfig] = useState({});

  const openDialog = (config = {}) => {
    setDialogConfig(config);
    setOpen(true);
  };

  const closeDialog = () => {
    setOpen(false);
    setDialogConfig({});
  };

  return {
    open,
    openDialog,
    closeDialog,
    dialogConfig
  };
};