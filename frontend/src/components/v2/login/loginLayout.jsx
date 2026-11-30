import { Outlet } from 'react-router-dom'
import LoginBrandPanel from './loginLeftSection'
import './login.css'

const LoginLayout = () => (
    <div className="crm-login">
        <main className="crm-login-main">
            <header className="crm-login-header">
                <img src="/vsph-logo-dark.png" alt="VSPH" className="crm-login-logo" />
            </header>
            <div className="crm-login-content">
                <Outlet />
            </div>
            <footer className="crm-login-footer">
                © {new Date().getFullYear()} VSPH
            </footer>
        </main>
        <LoginBrandPanel />
    </div>
)

export default LoginLayout
