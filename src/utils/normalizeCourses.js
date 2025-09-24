export function normalizeCourses(coursesJson, coursesCmsJson){
  const out = {}
  if (coursesCmsJson && Array.isArray(coursesCmsJson.items)){
    for (const s of coursesCmsJson.items){
      if(!s || !s.stream) continue
      out[s.stream] = out[s.stream] || {}
      for (const d of (s.degrees||[])){
        out[s.stream][d.name] = Array.isArray(d.subjects) ? d.subjects : []
      }
    }
    return out
  }
  return coursesJson || {}
}
