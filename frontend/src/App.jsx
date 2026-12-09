import  { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import DashBoard from './Pages/DashBoard'
import Home from './Pages/Home'
import { useState } from 'react'
import { getCurrentUser } from './apis/user.api'
import Scorer from './Pages/Scorer'
import { getResume } from './apis/resume.api'
import { setResume } from './redux/resumeSlice'
import { useDispatch } from 'react-redux'
import ResumeBuilder from './Pages/ResumeBuilder'
import InterviewStart from './Pages/InterviewStart'
import InterviewReport from './Pages/InterviewReport'
import InterviewPage from './Pages/InterviewPage'
import Roadmap from './Pages/Roadmap'
import Billing from './Pages/Billing'

const App = () => {
  const[user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch()

  useEffect(() => {
      const getUser = async()=>{
        const data = await getCurrentUser();
        setUser(data?.message);
        setLoading(false);
      }

      getUser();
  }, [])

  useEffect(() => {
      const getResumeData = async()=>{
        const res = await getResume();
        dispatch(setResume(res?.data));
      }

      getResumeData();
  }, [])

  if(loading){
    return (
      <div className='fixed top-0 left-0 w-full z-[9999]'>
        <div className='h-1 bg-black animate-pulse w-full'></div>
      </div>
    )
  }
  
  return (
    <div>
      <Routes>
        <Route path='/' element={
          user ? 
          <Navigate to="/dashboard" replace /> : 
          <Home setUser={setUser} />} />

        <Route path='/dashboard' element={
          user ? 
          <DashBoard user={user} setUser={setUser} /> :
          <Navigate to="/" replace />} />

        <Route path='/scorer' element={
          user ? 
          <Scorer user={user} setUser={setUser} /> :
          <Navigate to="/" replace />} />

        <Route path='/resume' element={
          user ?
          <ResumeBuilder user={user} setUser={setUser} /> 
          : <Navigate to="/" replace />
            
        } 
          />
        <Route path='/interview' element={
          user ?
          <InterviewStart  user={user} setUser={setUser} /> 
          : <Navigate to="/" replace />
            
        } 
        />
        <Route path='/interview/:id' element={
          user ?
          <InterviewPage  user={user} setUser={setUser} /> 
          : <Navigate to="/" replace />
            
        } 
        />
        <Route path='/interview/:id/report' element={
          user ?
          <InterviewReport  user={user} setUser={setUser} /> 
          : <Navigate to="/" replace />
            
        } 
        />
        <Route path='/roadmap' element={
          user ?
          <Roadmap  user={user} setUser={setUser} /> 
          : <Navigate to="/" replace />
            
        } 
        />
        <Route path='/billing' element={
          user ?
          <Billing user={user} setUser={setUser} /> 
          : <Navigate to="/" replace />
            
        } 
        />
      </Routes>
    </div>
  )
}

export default App