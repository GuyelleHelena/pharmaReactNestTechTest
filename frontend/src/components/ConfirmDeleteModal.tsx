import React from "react";

interface Props {
  isOpen: boolean;
  title?: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  isOpen,
  title = "Confirmation",
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  isLoading = false,
  onConfirm,
  onCancel,
}: Readonly<Props>) {

  if(isOpen) {
    return (
        <div style={overlayStyle}>
        <div style={modalStyle} role="dialog" aria-modal="true">
            <h3>{title}</h3>
            <p>{message}</p>

            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
            <button onClick={onCancel} disabled={isLoading}>
                {cancelLabel}
            </button>

            <button onClick={onConfirm} disabled={isLoading}>
                {isLoading ? "Deleting..." : confirmLabel}
            </button>
            </div>
        </div>
        </div>
    );
}
return null;
}

const overlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  backgroundColor: "rgba(0,0,0,0.4)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const modalStyle: React.CSSProperties = {
  background: "white",
  padding: "20px",
  borderRadius: "8px",
  minWidth: "300px",
};
