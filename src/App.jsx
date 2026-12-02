import { useState } from "react"
import Header from "./components/Header"
import Footer from "./components/Footer"
import StudentSummary from "./components/StudentSummary"
import StudentForm from "./components/StudentForm"
import StudentList from "./components/StudentList"
import StudentDetails from "./components/StudentDetails"
import initialStudents from "./data/initialStudents"
import { filterStudents } from "./utils/studentFilters"

const query = ""
const fieldOfStudy = ""

export default function App() {
  const [students, setStudents] = useState(initialStudents)
  const [selectedId, setSelectedId] = useState(null)

  function addStudent(data) {
    setStudents(current => [
      ...current,
      {
        ...data,
        id: Math.max(0, ...current.map(s => s.id)) + 1,
        active: true,
        createdAt: new Date().toISOString()
      }
    ])
  }

  function deleteStudent(id) {
    setStudents(current =>
      current.filter(student => student.id !== id)
    )
    setSelectedId(current =>
      current === id ? null : current
    )
  }

  function toggleActive(id) {
    setStudents(current =>
      current.map(student =>
        student.id === id
          ? { ...student, active: !student.active }
          : student
      )
    )
  }

  const visibleStudents = filterStudents(students, query, fieldOfStudy)
  const activeCount = students.filter(s => s.active).length
  const selectedStudent = students.find(s => s.id === selectedId) ?? null
  const existingEmails = students.map(s => s.email)

  return (
    <>
      <Header title="Panel studentów" />
      <main>
        <StudentSummary
          total={students.length}
          active={activeCount}
        />
        <StudentForm
          onAdd={addStudent}
          existingEmails={existingEmails}
        />
        <StudentDetails
          student={selectedStudent}
          onClose={() => setSelectedId(null)}
        />
        <StudentList
          students={visibleStudents}
          totalCount={students.length}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onDelete={deleteStudent}
          onToggleActive={toggleActive}
        />
      </main>
      <Footer />
    </>
  )
}