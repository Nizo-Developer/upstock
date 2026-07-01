import { Outlet } from 'react-router-dom'
import styles from '../css/layouts/MainLayout.module.css'
import Navbar from '../components/Navbar'

export default function MainLayout() {
  return (
    <div className={styles.container}>
      <Navbar />
      <div className={styles.content}>
        <Outlet />
      </div>
    </div>
  )
}