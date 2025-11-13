import { useCart } from '../context/CartContext'
import './Notification.css'

const Notification = () => {
  const { notification } = useCart()

  if (!notification) return null

  return (
    <div className="notification">
      <span className="notification-icon">✓</span>
      <span className="notification-message">{notification}</span>
    </div>
  )
}

export default Notification

