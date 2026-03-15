import React, { useEffect } from 'react';
import './ConfirmDialog.css';

/**
 * Dialog thông báo kết quả (thành công / thất bại), chỉ có nút OK để đóng.
 * @param {boolean} open - Dialog đang mở
 * @param {function} onClose - Gọi khi đóng (bấm OK hoặc overlay)
 * @param {'success'|'error'} type - Loại thông báo (đổi style)
 * @param {string} title - Tiêu đề dialog
 * @param {string} [message] - Nội dung thông báo (có thể dùng children thay)
 * @param {React.ReactNode} [children] - Nội dung tùy chỉnh (ưu tiên hơn message)
 */
function ConfirmDialog({ open, onClose, type = 'success', title, message, children }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const content = children != null ? children : message;

  return (
    <div
      className="confirm-dialog-overlay"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div className={`confirm-dialog confirm-dialog--${type}`}>
        <h2 id="confirm-dialog-title" className="confirm-dialog-title">
          {title}
        </h2>
        <div className="confirm-dialog-content">{content}</div>
        <div className="confirm-dialog-actions">
          <button type="button" className="confirm-dialog-btn confirm" onClick={onClose}>
            OK
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
