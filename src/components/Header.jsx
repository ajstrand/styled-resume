import './Header.css'
import { useState, useEffect } from 'preact/hooks'

const Header = ({ config, theme }) => {
  const { name, site, emailLabel, emailLinkValue } = config

  const [localTheme, setData] = useState(theme)

  useEffect(() => {
    const { mainColors } = theme
    setData(mainColors)
  }, [theme])

  const list = [
    { label: site, href: site },
    { label: emailLabel, href: emailLinkValue },

  ]
  let content
  const objectNotEmpty = Object.keys(config).length > 0
  if (objectNotEmpty) {
    const DetailsList = list.map((dataToRender) => {
      if (!dataToRender?.label) return null
      return (
        <li key={dataToRender?.label}>
          <a className="contact-details-anchor-tag" href={dataToRender?.href} target='_blank'>
            {dataToRender?.label}
          </a>
        </li>
      )
    })
    content = (
      <header className="header-base">
        <span className="contact-name">{name}</span>
        <ul className="contact-details">{DetailsList}</ul>
      </header>
    )
  } else {
    content = null
  }
  return content
}

export default Header
