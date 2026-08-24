function EmployeeRecord({ salary, position, company }) {
	return (
		<p>
			<span className="record-label">Salary:</span> {salary} -
			<span className="record-label">Position:</span> {position}- 
			<span className="record-label">Company:</span> {company}
		</p>
	)
}

export default EmployeeRecord
