import {
  Monitor,
  Users,
  UserCheck,
  CalendarDays,
  Settings,
  BarChart3,
  CreditCard,
  FileText,
  ClipboardCheck,
  BrainCircuit,
  CalendarCheck,
} from 'lucide-react'
import './Dashboard.css'

const modules = [
  { icon: Monitor, label: 'Equipamientos' },
  { icon: Users, label: 'Clientes' },
  { icon: UserCheck, label: 'Empleados' },
  { icon: CalendarDays, label: 'Calendario laboral' },
  { icon: Settings, label: 'Ajustes' },
  { icon: BarChart3, label: 'Informes' },
  { icon: CreditCard, label: 'Cobros' },
  { icon: FileText, label: 'Facturación' },
  { icon: ClipboardCheck, label: 'Asistencias' },
  { icon: BrainCircuit, label: 'IA' },
  { icon: CalendarCheck, label: 'Agenda' },
]

function Dashboard() {
  return (
    <main className="dashboard">
      {/* Logo dorado arriba */}
      <div className="dashboard-logo">
        <img src="/Logo.png" alt="Hello Nails" className="logo-img" />
      </div>

      {/* Línea separadora sutil */}
      <div className="dashboard-divider"></div>

      {/* Module cards grid */}
      <div className="dashboard-content">
        <div className="modules-grid">
          {modules.map((mod, index) => {
            const Icon = mod.icon
            return (
              <div className="module-card" key={index}>
                <div className="module-icon-wrapper">
                  <Icon size={26} strokeWidth={1.5} />
                </div>
                <span className="module-label">{mod.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </main>
  )
}

export default Dashboard
