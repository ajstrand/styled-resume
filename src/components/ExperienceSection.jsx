import AllColumns from './BuildColumns.jsx';
import './ExperienceSection.css';

const CreateSingleColumnJSX = ({ jobTitle, companyName, dateRange, jobTasks }) => (
  <div className="experience-project-item">
    <h3 className="experience-job-title-single">{jobTitle}</h3>
    <h3 className="experience-company-name-single">{companyName}</h3>
    <h4 className="experience-date-range-single">{dateRange}</h4>
    <ul className="list column-description">{jobTasks}</ul>
  </div>
);

const CreateJob = ({ multiColumn, companyName, dateRange, jobTitle, jobDescription }) => {
  const jobTasks = jobDescription?.map((item, index) => (
    <li key={index}>{item.text}</li>
  ))

  return (
    <div className="experience-project-item">
      {multiColumn
        ? <AllColumns jobTitle={jobTitle} companyName={companyName}
          dateRange={dateRange} jobTasks={jobTasks} modifier='ul' />
        : <CreateSingleColumnJSX jobTitle={jobTitle} companyName={companyName}
          dateRange={dateRange} jobTasks={jobTasks} />}
    </div>
  )
}

const ExperienceSection = ({ config, multiColumn }) => config.map((job, index) => (
  <CreateJob key={index} {...job} multiColumn={multiColumn} />
))

export default ExperienceSection
