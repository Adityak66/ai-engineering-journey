interface FooterProps {
  year?: number
  companyName?: string
}

function Footer({
  year = 2026,
  companyName = 'Employee Management',
}: FooterProps) {
  return (
    <footer className="app-footer">
      <p>
        &copy; {year} {companyName}. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
