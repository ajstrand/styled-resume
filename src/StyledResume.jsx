import { useState, useEffect } from 'preact/hooks'
import ResumeContent from './components/ResumeContent.jsx';
import defaultResumeDataObj from "./data/defaultResumeDataTemplate.js"
import pkg from 'prop-types';
const { string, shape, arrayOf } = pkg;
import './styles/tokens.css'
//import Viewport from './components/Viewport.jsx'

//TODO: fix me stackoverflow
const copyColor = (theme, userColors) => {
  if (userColors) {
    const propsToFind = ['accentColor', 'headerPrimaryColor']
    for (const key in theme) {
      const newKey = userColors[key]
      const old = theme[key]
      propsToFind.forEach((el) => {
        if (old[el] && newKey[el] !== undefined) {
          theme[key][el] = newKey[el]
        }
      })
    }
  }

  return theme
}

const StyledResume = (props) => {
  const { config, userColors } = props
  const [localTheme, setTheme] = useState(props.userColors)
  const [data, setData] = useState(defaultResumeDataObj)

  useEffect(() => {
    setData(config ? config : data)
    // let's copy all user properties into it
    //let res = copyColor(theme, userColors)
    //setTheme(res)
  }, [localTheme])

  const View = () => (
    // <Viewport>
    <ResumeContent config={data} userColors={localTheme} />
    // </Viewport>
  )

  return <View />
}

StyledResume.propTypes = {
  config: shape({
    header: shape({
      name: string.isRequired,
      site: string,
      emailLinkValue: string.isRequired,
      emailLabel: string.isRequired,
      phone: string
    }),
    //TODO: support various education types in props
    education: arrayOf(
      shape({
        college: shape({
          name: string,
          programOrDegree: string,
          dateRange: string
        }),
        bootcamp: shape({
          name: string,
          programOrDegree: string,
          dateRange: string
        })
      })
    ),
    experience: arrayOf(
      shape({
        companyName: string.isRequired,
        dateRange: string.isRequired,
        jobTitle: string.isRequired,
        jobDescription: arrayOf(
          shape({
            text: string.isRequired
          })
        )
      })
    ),
    projects: arrayOf(
      shape({
        dateRange: string,
        title: string,
        desc: string
      })
    ),
    skills: arrayOf(string)
  })
}

export default StyledResume
