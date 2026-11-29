import Step1Setup from "../Components/interview/Step1Setup"

const InterviewStart = ({user, setUser}) => {
  return (
    <div>
        <Step1Setup user={user} setUser={setUser} />
    </div>
  )
}

export default InterviewStart