interface HeaderProps {
  title?: string
  subtitle?: string
}

// Optional props allow customizing headings while falling back to sensible defaults.
function Header({
  title = 'Employee Management',
  subtitle = 'Manage your employees easily',
}: HeaderProps) {
  return (
    <header className="app-header">
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </header>
  )
}

export default Header
