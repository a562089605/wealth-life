// Course identity and original term persist after graduation; no retroactive contacts.
(function(root){'use strict';
 function enroll(s,st){if(st.version!==4)return;const id='relationship-teacher-'+st.id;s.people??=[];if(s.people.some(p=>p.id===id))return;const gender=Math.random()<.5?'female':'male',label=['master','doctorate'].includes(st.target)?'导师':'老师',names=gender==='female'?['林老师','陈老师','许老师','苏老师','江老师']:['周老师','李老师','王老师','赵老师','何老师'];const name=names.find(n=>!s.people.some(p=>p.name===n))||label+(s.people.length+1);const teacher={id,name,gender,relationshipRole:'teacher',teacherLabel:label,status:'教师',origin:'school',job:label,education:'未记录',studyProjectId:st.id,relation:10,metMonth:s.month,lastContactMonth:s.month,city:s.city};
  teacher.mentorSourceJob=s.job||null;
  if(isMHA(st))fillMHAProfessor(teacher);
  else if(label==='导师'&&isNurse(s.job))fillMentor(teacher);
  s.people.push(teacher);
 }
 const isNurse=job=>root.HospitalCareers?.roleFor(job)==='nurse';
 const isMHA=course=>course?.target==='master'&&course.field==='mha';
 function fillMHAProfessor(p){
  p.mhaProfessor=true;
  p.teacherLabel='老师';
  p.job='医疗管理专业教授';
  p.education='doctorate';
  p.educationSource='mha-professor-phd';
 }
 function needsMHAProfessor(s,p){
  if(p.relationshipRole!=='teacher'||p.mhaProfessor||!p.studyProjectId)return false;
  const course=s.study?.id===p.studyProjectId?s.study:s.educationPlans?.graduates?.find(g=>g.id===p.studyProjectId);
  return isMHA(course);
 }
 function needsNurseMentor(s,p){
  if(!root.HobbyLearning||p.nurseMentor||p.relationshipRole!=='teacher'||p.teacherLabel!=='导师')return false;
  // A later career change cannot establish the original course background.
  if(!isNurse(p.mentorSourceJob||p.sourceJob))return false;
  const course=s.study?.id===p.studyProjectId?s.study:s.educationPlans?.graduates?.find(g=>g.id===p.studyProjectId);
  return course?.field!=='educationLeadership'&&(!course?.target||['master','doctorate'].includes(course.target));
 }
 const needsMentor=(s,p)=>needsMHAProfessor(s,p)||needsNurseMentor(s,p);
 function fillMentor(p){
  if(!root.HobbyLearning)return;
  if(!p.job||['导师','老师','未记录'].includes(p.job))p.job='护理学教授';
  if(!p.education||p.education==='未记录'){
   p.education=p.educationLevel&&p.educationLevel!=='未记录'?p.educationLevel:'doctorate';
  }
  root.HobbyLearning.fillNursingInterests(p);
  p.nurseMentor=true;
 }
 function syncMentors(s){
  for(const p of s.people||[]){
   if(needsMHAProfessor(s,p))fillMHAProfessor(p);
   else if(needsNurseMentor(s,p))fillMentor(p);
  }
 }
 root.TeacherRelationships={enroll,needsMentor,syncMentors};
})(typeof window==='undefined'?globalThis:window);
