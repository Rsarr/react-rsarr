import './App.css'
import PlayerList from './components/PlayerList';
import 'bootstrap/dist/css/bootstrap.min.css';
import PlayerCard from './components/PlayerCard';



function App() {
  return (
    <>
      <div className="App">
        <h1>Player Cards</h1>
        <PlayerList />
      </div>
    </>
  )
}

export default App