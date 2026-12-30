function App() {
  return (
    <div className="flex items-center justify-center min-h-screen w-full bg-black px-6 md:px-10 lg:px-20" style={{padding: '0px 24px'}}>
      <div className="bg-green-900 bg-opacity-30 rounded-2xl" style={{width: '100%', maxWidth: '640px', padding: '0px', border: '2px solid #90EE90', borderRadius: '16px', overflow: 'hidden'}}>
        <div className="flex flex-col gap-0" style={{padding: '0px'}}>
        {/* Div 1 - Logo + Sello 18 */}
        <div className="flex items-center justify-between px-3 gap-4" style={{height: '80px', borderBottom: '2px solid #90EE90', minWidth: '0', paddingTop: '16px', paddingBottom: '16px'}}>
          <img src="/LogoSmall-500x500_short.png" alt="IGCBet Logo" style={{maxWidth: '30%', maxHeight: '100%', objectFit: 'contain', marginLeft: '26px', flexShrink: 0}} />
          <img src="/igcbet-sello-18.png" alt="Sello 18+" style={{maxWidth: '10%', maxHeight: '48px', objectFit: 'contain', marginRight: '26px', flexShrink: 0}} />
        </div>
        
        {/* Div 2 - Banner Multideporte */}
        <div className="flex items-center justify-center" style={{width: '100%', aspectRatio: '4/2', borderBottom: '2px solid #90EE90', overflow: 'hidden', padding: '0px'}}>
          <img src="/igcbet-cabecera-multideporte.webp" alt="Multideporte Banner" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
        
        {/* Div 3 - Texto "Tienes 18 años o más" */}
        <div className="flex items-center justify-center px-4" style={{height: '128px'}}>
          <span style={{fontSize: '54px', fontWeight: 'bold', textAlign: 'center', color: 'white', fontFamily: "'Google Sans', sans-serif"}}>
            <span style={{color: 'white'}}>Tienes</span> <span style={{color: '#CCFF00'}}>18 años</span> <span style={{color: 'white'}}>o más</span>
          </span>
        </div>
        
        {/* Div 4 - Botones */}
        <div className="flex flex-col items-center justify-center gap-4" style={{padding: '20px 24px'}}>
          {/* Botón SÍ, tengo 18 años o más */}
          <button onClick={() => {
            let clickId = '';
            
            // RedTrack típicamente guarda el clickid en window.rtk o window.rtkLib
            if (window.rtk && window.rtk.clickId) {
              clickId = window.rtk.clickId;
            } else if (window.rtkLib && window.rtkLib.clickId) {
              clickId = window.rtkLib.clickId;
            } else if (window.rtk && typeof window.rtk === 'object') {
              // Buscar en propiedades de window.rtk
              clickId = window.rtk.cid || window.rtk.id || '';
            }
            
            // Fallback: buscar en localStorage
            if (!clickId) {
              clickId = localStorage.getItem('rtk_clickid') || 
                       localStorage.getItem('clickid') ||
                       sessionStorage.getItem('rtk_clickid') ||
                       '';
            }
            
            const url = clickId 
              ? `https://trk.igcplay.live/click?clickid=${clickId}`
              : 'https://trk.igcplay.live/click';
            window.location.href = url;
          }} style={{
            width: '100%',
            height: '56px',
            backgroundColor: '#CCFF00',
            border: 'none',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingLeft: '24px',
            paddingRight: '24px',
            fontFamily: "'Google Sans', sans-serif",
            fontSize: '16px',
            fontWeight: 'bold',
            color: 'black',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>
            <span>Sí, tengo 18 años o más</span>
            <span style={{fontSize: '20px'}}>→</span>
          </button>
          
          {/* Botón Salir */}
          <button style={{
            width: '100%',
            height: '56px',
            backgroundColor: 'transparent',
            border: 'none',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Google Sans', sans-serif",
            fontSize: '16px',
            fontWeight: 'bold',
            color: 'white',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>
            Salir
          </button>
        </div>

        {/* Div 5 - Juego Responsable */}
        <div style={{backgroundColor: 'rgba(0, 0, 0, 0.5)', padding: '16px 24px', borderTop: '2px solid #90EE90', display: 'flex', alignItems: 'center', gap: '12px'}}>
          <img src="/igcbet-juego-responsable.png" alt="Juego Responsable" style={{maxWidth: '30px', height: '30px', objectFit: 'contain', flexShrink: 0}} />
          <div style={{display: 'flex', flexDirection: 'column', gap: '4px', flex: 1}}>
            <span style={{color: 'white', fontFamily: "'Google Sans', sans-serif", fontSize: '14px', fontWeight: 'bold'}}>
              Juega con responsabilidad
            </span>
            <span style={{color: '#999999', fontFamily: "'Google Sans', sans-serif", fontSize: '12px'}}>
              Al continuar, declaras tener 18 años o más
            </span>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

export default App;


