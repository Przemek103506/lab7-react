const studentCount = 12

export default function App() {
  return (
    <main className="container">
      <h1>Panel studentów</h1>
      <p>Aplikacja laboratoryjna React.</p>
      <p>Liczba studentów: {studentCount}</p>
      <p>
        {studentCount > 0
          ? "Status: Na liście znajdują się aktywne rekordy."
          : "Status: Brak studentów w bazie."}
      </p>
    </main>
  )
}