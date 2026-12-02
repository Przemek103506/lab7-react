import { useEffect, useState } from "react"
import Header from "./components/Header"
import Footer from "./components/Footer"
import StudentSummary from "./components/StudentSummary"
import StudentForm from "./components/StudentForm"
import StudentFilters from "./components/StudentFilters"
import StudentList from "./components/StudentList"
import StudentDetails from "./components/StudentDetails"
import initialStudents from "./data/initialStudents"
import { filterStudents } from "./utils/studentFilters"

const STORAGE_KEY = "lab7.students"

function loadStudents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return initialStudents
    }
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : initialStudents
  } catch (error) {
    console.error("Nie udało się odczytać danych:", error)
    return initialStudents
  }
}

export default function App() {
  // Stan domenowy inicjalizowany z localStorage
  const [students, setStudents] = useState(loadStudents)

  // Stan interfejsu
  const [selectedId, setSelectedId] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [fieldOfStudy, setFieldOfStudy] = useState("")
  const [sort, setSort] = useState("fullName")
  const [order, setOrder] = useState("asc")

  // Synchronizacja listy studentów z systemem zewnętrznym (localStorage)
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
  }, [students])

  // Aktualizacja tytułu karty przeglądarki
  useEffect(() => {
    document.title = `Studenci (${students.length})`
  }, [students.length])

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
    setIsFormOpen(false)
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

  function resetStudents() {
    setStudents(initialStudents)
    setSelectedId(null)
    setSearchQuery("")
    setFieldOfStudy("")
  }

  // Wartości pochodne wyliczane podczas renderowania
  const visibleStudents = filterStudents(students, {
    searchQuery,
    fieldOfStudy,
    sort,
    order
  })
  const activeCount = students.filter(student => student.active).length
  const selectedStudent = students.find(s => s.id === selectedId) ?? null
  const existingEmails = students.map(s => s.email)
  const availableFields = Array.from(
    new Set(students.map(s => s.fieldOfStudy))
  ).sort((a, b) => a.localeCompare(b, "pl"))

  return (
    <>
      <Header title="Panel studentów" />
      <main>
        <StudentSummary
          total={students.length}
          active={activeCount}
          filtered={visibleStudents.length}
        />

        <div className="toolbar">
          <button
            type="button"
            onClick={() => setIsFormOpen(current => !current)}
          >
            {isFormOpen ? "Zamknij formularz" : "Dodaj nowego studenta"}
          </button>

          <button type="button" onClick={resetStudents}>
            Przywróć dane przykładowe
          </button>
        </div>

        {isFormOpen && (
          <StudentForm
            onAdd={addStudent}
            existingEmails={existingEmails}
          />
        )}

        <StudentFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          fieldOfStudy={fieldOfStudy}
          onFieldChange={setFieldOfStudy}
          availableFields={availableFields}
          sort={sort}
          onSortChange={setSort}
          order={order}
          onOrderChange={setOrder}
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