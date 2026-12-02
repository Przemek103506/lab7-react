import Header from "./components/Header"
import Footer from "./components/Footer"
import StudentSummary from "./components/StudentSummary"
import StudentList from "./components/StudentList"
import initialStudents from "./data/initialStudents"
import { filterStudents } from "./utils/studentFilters"

const query = ""
const fieldOfStudy = ""

export default function App() {
  const visibleStudents = filterStudents(initialStudents, query, fieldOfStudy)
  const activeCount = initialStudents.filter(s => s.active).length

  return (
    <>
      <Header title="Panel studentów" />
      <main>
        <StudentSummary
          total={initialStudents.length}
          active={activeCount}
        />
        <StudentList
          students={visibleStudents}
          totalCount={initialStudents.length}
        />
      </main>
      <Footer />
    </>
  )
}