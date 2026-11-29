import { useState } from "react";
import Sidebar from "../Components/Sidebar";
import { useNavigate } from "react-router-dom";
import api from "../utils/axios";
import { motion } from "motion/react";
import { FiSidebar } from "react-icons/fi";
import { useEffect } from "react";
import { getAllInterview } from "../apis/interview.api";
import StatsBox from "../Components/StatsBox";
import InterviewGraph from "../Components/InterviewGraph";

const DashBoard = ({ user, setUser }) => {
  const [sideBarOpen, setSideBarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [stats, setStats] = useState({
    totalInterview: 0,
    totalQuestion: 0,
    completed: 0,
    averageScore: 0,
  });

  const [technicalData, setTechnicalData] = useState([]);

  const [hrData, setHrData] = useState([]);

  const [technicalCount, setTechnicalCount] = useState(0);

  const [hrCount, setHrCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchInterview = async ()=>{
      const res = await getAllInterview()
      setStats(res.stats)
      setTechnicalData(res.technicalData)
      setHrData(res.hrData)
      setTechnicalCount(res.technicalCount)
      setHrCount(res.hrCount)
    }

    fetchInterview()
  }, [])
  

  const handleLogout = async () => {
    try {
      const res = await api.get("/api/auth/logout");

      if (res.data.success) {
        setUser(null);
        navigate("/");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="bg-white min-h-screen text-[#0A0A0A] text-lg font-sans flex ">
      <Sidebar
        user={user}
        onNewInterview={() => navigate("/interview")}
        onLogout={handleLogout}
        sideBarOpen={sideBarOpen}
        setSideBarOpen={setSideBarOpen}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <motion.main
        className={`flex-1 min-h-screen px-3 sm:px-4 md:px-6 py-4 md:py-6 transition-all duration-300 ${sideBarOpen ? "md:ml-[260px]" : "md:ml-[72px]"} `}
      >
        {/*Top Area */}
        <div className="flex items-center justify-between mb-5 md:mb-6">
          <div className="flex items-center gap-2 ">
            <motion.button 
            whileHover={{scale:1.1}}
            whileTap={{scale: 0.95}}
            onClick={()=> setMobileOpen(true)}
            className="md:hidden text-black/40 hover:text-[#0A0A0A] transition-colors "
            >
              <FiSidebar size={17} />
            </motion.button>

            <motion.div
              initial={{opacity:0, y: -12}}
              animate={{opacity:1, y:0}}
              transition={{duration:0.4}}
            >
              <p className="text-black/40 text-[11px] md:text-xs font-medium mb-0.5 " >Overview</p>
              <h2 className="text-lg md:text-xs font-bold text-[#0A0A0A]  " >Hello, {user?.name?.split(" ")[0]}👋</h2>
            </motion.div>
          </div>
        </div>

        <div className="h-px bg-black/8 mb-5 md:mb-6 " />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-2.5 ">
          <StatsBox
            label= "Total Interview"
            value = {stats?.totalInterview}
            subHighLight="All Time"
            sub="Interviews Created"
            index={0}
          /> 
          <StatsBox
            label= "Question Solved"
            value = {stats?.totalQuestion}
            subHighLight="Answered"
            sub="Across All Interview"
            index={1}
          /> 
          <StatsBox
            label= "Completed"
            value = {stats?.completed}
            subHighLight={`${stats?.totalInterviews || 0} Total`}
            sub="Interviews Finished"
            index={2}
          /> 
          <StatsBox
            label= "Average Score"
            value = {`${Math.round(stats?.averageScore || 0)}/100`}
            subHighLight="Completed Only"
            sub="Average performance"
            index={3}
          />  
        </div>
        <motion.div
        initial={{opacity:0}}
        animate={{opacity:1}}
        transition={{duration: 0.4, delay: 0.3 }}
        >
          <p className="text-black/40 text-[10px] font-semibold uppercase tracking-widest mt-2.5 mb-1 "> Performance </p> 

          <h3 className="text-[#0A0A0A] font-bold text-sm mb:text-base mb-3 md:mb-4 ">Interview History</h3>

        </motion.div>
          <InterviewGraph 
          technicalData={technicalData}
          technicalCount={technicalCount}
          hrData={hrData}
          hrCount={hrCount}
          />
      </motion.main>
    </div>
  );
};

export default DashBoard;
