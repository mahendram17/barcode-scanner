
import InfoPage from './InfoPage';

function App() {
  // The value encoded in the barcode is the URL to the info page

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 60 }}>
     <InfoPage/>
    </div>
  );
}

export default App;
