interface SidebarProps {
  items?: string[]
  activeItem?: string
}

const DEFAULT_NAV_ITEMS = ['Dashboard', 'Employees', 'Departments', 'Settings']

function Sidebar({
  items = DEFAULT_NAV_ITEMS,
  activeItem = 'Employees',
}: SidebarProps) {
  return (
    <aside className="app-sidebar">
      <h2>Navigation</h2>
      <ul>
        {items.map((item) => (
          <li
            key={item}
            className={item === activeItem ? 'nav-item active' : 'nav-item'}
          >
            {item}
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default Sidebar
