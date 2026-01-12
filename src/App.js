import './App.css';
import myPhoto from './myImage/photo.jpg';

function App() {
  return (
    <div className="App">
      <header className="App-header">

        <img src={myPhoto} className="my-image" alt="My" />

        <p>I am creating a React app for deployment testing.</p>

      </header>
    </div>
  );
}

export default App;
