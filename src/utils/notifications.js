// Using: react-hot-toast for notifications
import toast from 'react-hot-toast';

export const notify = {
  success: (message) => {
    toast.success(message, {
      duration: 3000,
      position: 'top-right',
      style: {
        background: '#10b981',
        color: '#fff',
      },
    });
  },
  
  error: (message) => {
    toast.error(message, {
      duration: 4000,
      position: 'top-right',
      style: {
        background: '#ef4444',
        color: '#fff',
      },
    });
  },
  
  info: (message) => {
    toast(message, {
      duration: 3000,
      position: 'top-right',
      icon: 'ℹ️',
    });
  },
  
  loading: (message) => {
    return toast.loading(message, {
      position: 'top-right',
    });
  },
  
  dismiss: (toastId) => {
    toast.dismiss(toastId);
  },
};
