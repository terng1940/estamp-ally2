import { useState, useCallback } from 'react';
import QrPaymentDialog from 'views/components/dialog/QRPaymentDialog';

export function useQrPromptPayDialog() {
    const [state, setState] = useState({ open: false, opts: {} });

    const openQrPromptPayDialog = useCallback((opts = {}) => {
        setState({ open: true, opts });
    }, []);

    const closeQrPromptPayDialog = useCallback(() => {
        setState((s) => ({ ...s, open: false }));
    }, []);

    const qrPromptPayDialogComponent = (
        <QrPaymentDialog
            open={state.open}
            qrCode={state.opts.qrCode}
            amount={state.opts.amount}
            orderRef={state.opts.qrRef}
            onClose={closeQrPromptPayDialog}
        />
    );

    return { openQrPromptPayDialog, closeQrPromptPayDialog, qrPromptPayDialogComponent };
}
