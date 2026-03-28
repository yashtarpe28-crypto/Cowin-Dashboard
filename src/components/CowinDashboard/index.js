// Write your code here
import Loader from 'react-loader-spinner'
import {Component} from 'react'
import VaccinationCoverange from '../VaccinationCoverage'
import VaccinationByGender from '../VaccinationByGender'
import VaccinationByAge from '../VaccinationByAge'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  in_process: 'LOADING',
  failure: 'FAILURE',
}

class CowinDashboard extends Component {
  state = {
    vaccinationData: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getVaccintionData()
  }

  getVaccintionData = async () => {
    this.setState({
      apiStatus: apiStatusConstants.in_process,
    })
    const covidVaccinationDataApiUr =
      'https://apis.ccbp.in/covid-vaccination-data'
    const response = await fetch(covidVaccinationDataApiUr)
    if (response.ok === true) {
      const fetchData = await response.json()
      console.log(fetchData)
      const updateData = {
        last7DaysVaccination: fetchData.last_7_days_vaccination.map(
          eachData => ({
            vaccineDate: eachData.vaccine_date,
            dose1: eachData.dose_1,
            dose2: eachData.dose_2,
          }),
        ),
        vaccinationByAge: fetchData.vaccination_by_age.map(ageRange => ({
          age: ageRange.age,
          count: ageRange.count,
        })),
        vaccinationByGender: fetchData.vaccination_by_gender.map(
          genderCount => ({
            count: genderCount.count,
            gender: genderCount.gender,
          }),
        ),
      }
      this.setState({
        vaccinationData: updateData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
    console.log(response)
  }

  renderVaccinationStatus = () => {
    const {vaccinationData} = this.state
    return (
      <>
        <VaccinationCoverange
          vaccinationConverangeDetails={vaccinationData.last7DaysVaccination}
        />
        <VaccinationByGender
          vaccinationByGenderDetails={vaccinationData.vaccinationByGender}
        />
        <VaccinationByAge
          vaccinationByAgeDetails={vaccinationData.vaccinationByAge}
        />
      </>
    )
  }

  renderLoaderView = () => (
    <div data-testid="loader" className="loader">
      <Loader type="ThreeDots" color="#ffffff" height={80} width={80} />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-conatiner">
      <div>
        <img
          src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
          alt="failure view"
          className="failure-view-img"
        />
        <h1 className="failure-text">Something went wrong</h1>
      </div>
    </div>
  )

  renderVaccinationAllViews = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderVaccinationStatus()
      case apiStatusConstants.in_process:
        return this.renderLoaderView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="cowin-dashboard-conatiner">
        <div className="website-logo-conatiner">
          <img
            src="https://assets.ccbp.in/frontend/react-js/cowin-logo.png"
            alt="website logo"
            className="logo"
          />
          <h1 className="co-win-heading">Co-WIN</h1>
        </div>
        <h1 className="text-vaccination">CoWIN Vaccination in India</h1>
        {this.renderVaccinationAllViews()}
      </div>
    )
  }
}
export default CowinDashboard
