import { useEffect, useState } from 'react'
import './App.css'

const FestivalSamedi = [
  { id: 1, name: "Atlas", artiste: "Lune Rouge", temperature: "15H - 16H", style: "Indie", jour: "SAMEDI"},
  { id: 2, name: "Echo", artiste: "Nébula", temperature: "15H30 - 16H30", style: "Électro", jour: "SAMEDI"},
  { id: 3, name: "Rivage", artiste: "Milo & June", temperature: "17H - 18H", style: "Folk", jour: "SAMEDI"},
  { id: 4, name: "Atlas", artiste: "Les orages", temperature: "17H30 - 18H30", style: "Rock", jour: "SAMEDI"},
  { id: 5, name: "Echo", artiste: "Kobalt", temperature: "19H - 20H", style: "Techno", jour: "SAMEDI"},
  { id: 6, name: "Rivage", artiste: "Soleil Noir", temperature: "20H - 21H", style: "Soul", jour: "SAMEDI"},
]

const FestivalDimanche = [
  { id: 1, name: "Rivage", artiste: "Alba", temperature: "15H - 16H", style: "Jazz", jour: "DIMANCHE"},
  { id: 2, name: "Atlas", artiste: "Velours", temperature: "15H30 - 16H30", style: "Pop", jour: "DIMANCHE"},
  { id: 3, name: "Écho", artiste: "Phase 7", temperature: "17H - 18H", style: "House", jour: "DIMANCHE"},
  { id: 4, name: "Rivage", artiste: "Les Dunes", temperature: "17H30 - 18H30", style: "Folk", jour: "DIMANCHE"},
  { id: 5, name: "Atlas", artiste: "Nuit Blanche", temperature: "19H - 20H", style: "Rock", jour: "DIMANCHE"},
  { id: 6, name: "Écho", artiste: "Mirage", temperature: "20H - 21H", style: "Électro", jour: "DIMANCHE"},
]

function Loading() {
  return (
    <main className="main">
      <div className="skeleton sk-toolbar"></div>

      <div className="grid">
        {[1, 2, 3, 4].map((n) => (
          <div className="card" key={n}>
            <div className="skeleton sk-line"></div>
            <div className="skeleton sk-line short"></div>
            <div className="skeleton sk-line"></div>
          </div>
        ))}
      </div>
    </main>
  )
}

function App() {
  const [loading, setLoading] = useState(true)
  const [equipments, setEquipments] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    const timer = setTimeout(() => {
      setEquipments(FestivalSamedi)
      setLoading(false)
    }, 1000) // 1 seconde d'attente

    return () => clearTimeout(timer)
  }, [])

  const text = search.toLowerCase()

  const visibleSamedi = equipments.filter((sam) => {
    return sam.name.toLowerCase().includes(text) || sam.artiste.toLowerCase().includes(text)
  })

  const visibleDimanche = FestivalDimanche.filter((dim) => {
    return dim.name.toLowerCase().includes(text) || dim.artiste.toLowerCase().includes(text)
  })

  return (
    <>
      <header className="header">
        <h1>Festivité numérique</h1>
        <h2>Le samedi et dimanche de 15H à 21H</h2>
      </header>

      {loading ? (
        <Loading />
      ) : (
        <main className="main">
          <div className="toolbar">
            <input
              type="search"
              placeholder="Faite une recherche (exexmple: Atlas)"
              aria-label="Rechercher un équipement"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          
          <section className="grid"> 
            {visibleSamedi.map((sam) => (
              <article key={sam.id} className="card">
                <h3>{sam.name}</h3>
                <p className="type">{sam.artiste}</p>
                <p>DATE : {sam.jour}</p>
                <p>HEURE : {sam.temperature}</p>
                <p>STYLE : {sam.style}</p>
              </article>
            ))}

            {visibleSamedi.length === 0 && (
              <p className="empty">Aucun équipement trouvé.</p>
            )}
          </section>
          <br />
          <section className="grid"> 
            {visibleDimanche.map((dim) => (
              <article key={dim.id} className="card">
                <h3>{dim.name}</h3>
                <p className="type">{dim.artiste}</p>
                <p>DATE : {dim.jour}</p>
                <p>HEURE : {dim.temperature}</p>
                <p>STYLE : {dim.style}</p>
              </article>
            ))}

            {visibleDimanche.length === 0 && (
              <p className="empty">Aucun équipement trouvé.</p>
            )}
          </section>

        </main>
      )}
    </>
  )
}

export default App