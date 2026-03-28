// Write your code here
import {BarChart, Bar, XAxis, YAxis, Legend} from 'recharts'

import './index.css'

const VaccinationCoverage = props => {
  const dataFormatter = number => {
    if (number > 100) {
      return `${(number / 100).toString()}k`
    }
    return number.toString()
  }
  const {vaccinationConverangeDetails} = props
  return (
    <div className="vaccinationCoverage-conta">
      <h1 className="converange-heading">Vaccination Coverage</h1>
      <BarChart
        width={900}
        height={400}
        data={vaccinationConverangeDetails}
        margin={{
          top: 5,
        }}
      >
        <XAxis
          dataKey="vaccineDate"
          tick={{
            stroke: '#6c757d',
            strokeWidth: 1,
            fontSize: 15,
            fontFamily: 'Roboto',
          }}
        />
        <YAxis
          tickFormatter={dataFormatter}
          tick={{
            stroke: '#6c757d',
            strokeWidth: 0.5,
          }}
        />
        <Legend
          wrapperStyle={{
            padding: 30,
            textAlign: 'center',
            fontSize: 12,
            fontFamily: 'Roboto',
          }}
        />
        <Bar
          dataKey="dose1"
          name="Dost 1"
          radius={[10, 10, 0, 0]}
          fill="#2d87bb"
          barSize="20%"
        />
        <Bar
          dataKey="dose2"
          name="Dost 2"
          radius={[5, 5, 0, 0]}
          fill="#f54394"
          barSize="20%"
        />
      </BarChart>
    </div>
  )
}
export default VaccinationCoverage
