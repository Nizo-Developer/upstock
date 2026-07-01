import { useNavigate } from "react-router-dom"
import styles from "../css/components/Navbar.module.css"
import { History, Warehouse } from "lucide-react";


export default function Navbar() {
  const navigate = useNavigate();

  const iconColor = "white"

  const pages = [
    {
      icon: <Warehouse color={iconColor}/>,
      path: '/'
    },
    {
      icon: <History color={iconColor}/>,
      path: '/history'
    }
  ]

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        {
          pages.map((item) => {
            return (
              <div className={styles.nav}>
                <button onClick={() => navigate(item.path)}>
                  {item.icon}
                </button>
              </div>
            )
          })
        }
      </div>
    </div>
  )
} 