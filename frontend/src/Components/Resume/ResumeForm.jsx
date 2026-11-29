import { FiPlus, FiTrash2 } from "react-icons/fi"

function Input({label, value, onChange, placeholder, type= "text"}){
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[10px] font-semibold text-black/70 uppercase tracking-wider ">
        {label}
      </label>
      <input 
      type={type} 
      placeholder={placeholder}
      onChange={(e)=> onChange(e.target.value)}
      value={value}
      className="bg-white border-2 border-black/25 text-[#0A0A0A] text-xs rounded-lg px-2.5 py-2 outline-none focus:border-black/60 transition-colors placeholder-black/30 shadow-[0_2px_8px_rgba(0,0,0,0.04)] "
      />
    </div>
  )
}

function TextArea({label, value, onChange, placeholder, rows = 3}){
  return(
    <div className="flex flex-col gap-1">
      <label className="text-[10px] font-semibold text-black/70 uppercase tracking-wider ">
        {label}
      </label>
      <textarea
      placeholder={placeholder}
      onChange={(e)=> onChange(e.target.value)}
      value={value}
      rows={rows}
      className="bg-white border-2 border-black/25 text-[#0A0A0A] text-xs rounded-lg px-2.5 py-2 outline-none focus:border-black/60 transition-colors placeholder-black/30 resize-none shadow-[0_2px_8px_rgba(0,0,0,0.04)] "
      />
    </div>
  )
}

function EntryCard({children, onRemove}){
  return(
    <div className="relative overflow-hidden bg-[#F8F9FA] border-2 border-black/15 rounded-xl p-3 shadow-[0_2px_10px_rgba(0,0,0,0.05)] ">
        <button
        onClick={onRemove}
        className="absolute top-2.5 right-2.5 z-10 text-black/35 hover:text-red-500 transition-colors ">
          <FiTrash2 size={13} />
        </button>
        <div className="relative flex flex-col gap-2.5 pr-6 ">
          {children}
        </div>
    </div>
  )
}



const ResumeForm = ({step, data, setData}) => {

  if(step === 1) {
    return (
      <div className="flex flex-col gap-3" >

        <Input label="Full Name" placeholder="Vineet Surve" onChange={(v)=> setData({...data, name:v})} value={data.name}  />

        <Input label="Email" placeholder="vineet@gmail.com" onChange={(v)=> setData({...data, email:v})} value={data.email}  />

        <Input label="Phone" placeholder="+91 83293XXXX" onChange={(v)=> setData({...data, phone:v})} value={data.phone}  />

        <Input label="location" placeholder="Dehradun, Uttrakhand" onChange={(v)=> setData({...data, location:v})} value={data.location}  />

        <Input label="LinkedIn URL" placeholder="linkedin.com/in/vineet" onChange={(v)=> setData({...data, linkedin:v})} value={data.linkedin}  />

        <Input label="GitHub" placeholder="github.com/vineet" onChange={(v)=> setData({...data, github:v})} value={data.github}  />
      </div>
    )
  }

  if(step === 2){
    return (
      <div className="flex flex-col gap-3 ">
          <TextArea 
          label="Professional Summary" 
          placeholder="Backend Developer with 2+ years of experience building scalable Node.js and MongoDb application..."
          rows={5}
          onChange={(v)=>setData({...data, summary:v})}
          value={data.summary}
          />
          <p className="text-[10px] text-black/40 ">
            Leave empty  to skip this section. 
          </p>
      </div>
    )
  }

  if(step === 3){
    return (
      <div className="flex flex-col gap-3 ">
          <TextArea 
          label="Skills (comma separated)" 
          placeholder="JavaScript, TypeScript, React, Redis, AWS,Git"
          rows={4}
          onChange={(v)=>setData({...data, skills:v})}
          value={data.skills}
          />
          <p className="text-[10px] text-black/40 ">
            Leave empty  to skip this section. 
          </p>
      </div>
    )
  }

  if(step === 4){
    const addExp = ()=>{
      setData({
        ...data, experience: [...data.experience, {company:"",role:"", duration:"", description: "" }]
      })
    }
    const onRemove = (idx)=>{
      setData({...data, experience: data.experience.filter((_,i)=>i!==idx)});
    }
    const updateExp = (idx, field, value)=>{
      const updated = data.experience.map((exp,i)=>
      i === idx ? {...exp, [field]: value}: exp);
      setData({...data, experience: updated})
    }
    return(
      <div className="flex flex-col gap-3 ">
        {data.experience.length === 0 && 
        <p className="text-xs text-black/40 text-center py-3">
          No experience added yet. Click below to add.
        </p>
        }
        {
          data.experience.map((exp, idx)=>(
            <EntryCard key={idx} onRemove={()=>onRemove(idx)} >
              <Input label="Company" placeholder="ABC Technologies" onChange={(v)=>updateExp(idx, "company", v)} value={exp.company} />
              <Input label="Role" placeholder="Backend Developer" onChange={(v)=>updateExp(idx, "role", v)} value={exp.role} /> 
              <Input label="Duration" placeholder="Jan 2026 - Dec 2026" onChange={(v)=>updateExp(idx, "duration", v)} value={exp.duration} />
              <TextArea label="Description" placeholder="Build REST APIs " onChange={(v)=>updateExp(idx, "description", v)} value={exp.description} />
            </EntryCard>
          ))
        }
        <button
        onClick={addExp}
        className=" flex items-center justify-center gap-1.5 w-full py-2.5 border border-dashed border-black/45 rounded-xl text-xs text-black/45 hover:border-black/40 hover:text-[#0A0A0A] transition-all ">
          <FiPlus size={13} />
          Add Experience
        </button>
      </div>
    )
  }

  if(step === 5){
    const addPro = ()=>{
      setData({
        ...data, projects: [...data.projects, {name:"",techStack:"", github:"", description: "" }]
      })
    }
    const onRemove = (idx)=>{
      setData({...data, projects: data.projects.filter((_,i)=>i!==idx)});
    }
    const updatePro = (idx, field, value)=>{
      const updated = data.projects.map((pro,i)=>
      i === idx ? {...pro, [field]: value}: pro);
      setData({...data, projects: updated})
    }
    return(
      <div className="flex flex-col gap-3 ">
        {data.projects.length === 0 && 
        <p className="text-xs text-black/40 text-center py-3">
          No projects added yet. Click below to add.
        </p>
        }
        {
          data.projects.map((pro, idx)=>(
            <EntryCard key={idx} onRemove={()=>onRemove(idx)} >
              <Input label="Name" placeholder="InterviewIQ" onChange={(v)=>updatePro(idx, "name", v)} value={pro.name} />
              <Input label="Tech Stack" placeholder="React, Node.js " onChange={(v)=>updatePro(idx, "techStack", v)} value={pro.techStack} /> 
              <Input label="Github Link" placeholder="github.com/vineet/interviewiq" onChange={(v)=>updatePro(idx, "github", v)} value={pro.github} />
              <TextArea label="Description" placeholder="Ai-Powered interview prepration platform with mock interviews and resume building " onChange={(v)=>updatePro(idx, "description", v)} value={pro.description} />
            </EntryCard>
          ))
        }
        <button
        onClick={addPro}
        className=" flex items-center justify-center gap-1.5 w-full py-2.5 border border-dashed border-black/45 rounded-xl text-xs text-black/45 hover:border-black/40 hover:text-[#0A0A0A] transition-all ">
          <FiPlus size={13} />
          Add Project
        </button>
      </div>
    )
  }

  if(step === 6){
    const addEdu = ()=>{
      setData({
        ...data, education: [...data.education, {college:"",degree:"", branch:"", cgpa: "", year:"" }]
      })
    }
    const onRemove = (idx)=>{
      setData({...data, education: data.education.filter((_,i)=>i!==idx)});
    }
    const updateEdu = (idx, field, value)=>{
      const updated = data.education.map((edu,i)=>
      i === idx ? {...edu, [field]: value}: edu);
      setData({...data, education: updated})
    }
    return(
      <div className="flex flex-col gap-3 ">
        {data.education.length === 0 && 
        <p className="text-xs text-black/40 text-center py-3">
          No education added yet. Click below to add.
        </p>
        }
        {
          data.education.map((edu, idx)=>(
            <EntryCard key={idx} onRemove={()=>onRemove(idx)} >
              <Input label="college/ University" placeholder="SR group of Institution" onChange={(v)=>updateEdu(idx, "college", v)} value={edu.college} />
              <Input label="Degree" placeholder="B.Tech" onChange={(v)=>updateEdu(idx, "degree", v)} value={edu.degree} /> 
              <Input label="Branch" placeholder="Computer Science" onChange={(v)=>updateEdu(idx, "branch", v)} value={edu.branch} />
              <Input label="CGPA" placeholder="8.5" onChange={(v)=>updateEdu(idx, "cgpa", v)} value={edu.cgpa} />
              <Input label="Year" placeholder="2023-2027" onChange={(v)=>updateEdu(idx, "year", v)} value={edu.year} />
            </EntryCard>
          ))
        }
        <button
        onClick={addEdu}
        className=" flex items-center justify-center gap-1.5 w-full py-2.5 border border-dashed border-black/45 rounded-xl text-xs text-black/45 hover:border-black/40 hover:text-[#0A0A0A] transition-all ">
          <FiPlus size={13} />
          Add Education
        </button>
      </div>
    )
  }
}



export default ResumeForm;