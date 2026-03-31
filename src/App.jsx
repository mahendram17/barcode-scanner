
import Barcode from 'react-barcode';

function App() {
  // The value encoded in the barcode is the URL to the info page
  const infoUrl = `${window.location.origin}/info`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 60 }}>
      <h1>Scan the Barcode Below</h1>
      <p>Scan this barcode with your phone or scanner. It will open a page with my information.</p>
      <div style={{ background: '#fff', padding: 24, borderRadius: 8, boxShadow: '0 2px 8px #0001' }}>
        <Barcode value={infoUrl} width={2} height={100} displayValue={false} />
      </div>
      <p style={{ marginTop: 32, color: '#888' }}>
        Or visit: <a href={infoUrl}>{infoUrl}</a>
      </p>
    </div>
  );
}

export default App;
