export function filterStudents(students, query = "", fieldOfStudy = "") {
  const normalizedQuery = query.trim().toLowerCase()
  const normalizedField = fieldOfStudy.trim().toLowerCase()

  const filtered = students.filter(student => {
    const matchesName =
      !normalizedQuery ||
      student.fullName.toLowerCase().includes(normalizedQuery)

    const matchesField =
      !normalizedField ||
      student.fieldOfStudy.toLowerCase().includes(normalizedField)

    return matchesName && matchesField
  })

  return [...filtered].sort((a, b) =>
    a.fullName.localeCompare(b.fullName, "pl")
  )
}