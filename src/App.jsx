import Header from "./components/Header"
import Footer from "./components/Footer"
import StudentSummary from "./components/StudentSummary"

const totalStudents = 12
const activeStudents = 9

export default function App() {
  return (
    <>
      <Header title="Panel studentów" />
      <main>
        <StudentSummary total={totalStudents} active={activeStudents} />
        <p>Treść aplikacji.</p>
      </main>
      <Footer />
    </>
  )
}