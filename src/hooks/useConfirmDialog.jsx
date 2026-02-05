import React, { useCallback, useState } from 'react';
import PaymentConfirmDialog from 'views/components/dialog/PaymentConfirmDialog';

export function useConfirmDialog() {
    const [state, setState] = useState({ open: false, opts: {}, resolve: null });

    const confirmDialog = useCallback((opts = {}) => {
        return new Promise((resolve) => {
            setState({ open: true, opts, resolve });
        });
    }, []);

    const handleClose = () => {
        state.resolve && state.resolve(false);
        setState({ open: false, opts: {}, resolve: null });
    };

    const handleConfirm = () => {
        state.resolve && state.resolve(true);
        setState({ open: false, opts: {}, resolve: null });
    };

    const confirmDialogcomponent = (
        <PaymentConfirmDialog
            open={state.open}
            title={state.opts.title}
            content={state.opts.content}
            amount={state.opts.amount}
            confirmText={state.opts.confirmText}
            cancelText={state.opts.cancelText}
            onClose={handleClose}
            onConfirm={handleConfirm}
        />
    );

    return { confirmDialog, confirmDialogcomponent };
}
