import React from "react";
import "./Toast.css";

const Toast = ({ toasts = [], remove }) => {
  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.type}`} onClick={() => remove && remove(t.id)}>
          <div className="toast-message">{t.message}</div>
        </div>
      ))}
    </div>
  );
};

export default Toast;
