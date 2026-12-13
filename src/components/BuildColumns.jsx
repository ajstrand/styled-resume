import './BuildColumns.css';

export const AllColumns = ({ companyName, dateRange, jobTitle, jobTasks, modifier }) => {
  const Element = modifier || 'div'
  return (
    <>
      <div className='details'>
        <div className='left-column details'>
          <div className='plain-right-column-title'>{jobTitle}</div>
          <div className='plain-left-column-name'>{companyName}</div>
        </div>
        <div className='right-column'>
          <div className='plain-left-column-date-range'>- {dateRange}</div>
        </div>
      </div>
      <Element className='list plain-right-column-description'>
        {jobTasks}
      </Element>
    </>
  )
}

export default AllColumns
