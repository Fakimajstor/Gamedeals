import { useState, useEffect } from "react";

const AFFILIATE_BASE = "https://www.cheapshark.com/redirect?dealID=";

const STORES = {
  1:  { name: "Steam",            icon: "https://www.cheapshark.com/img/stores/icons/0.png" },
  2:  { name: "GamersGate",       icon: "https://www.cheapshark.com/img/stores/icons/1.png" },
  3:  { name: "Green Man Gaming", icon: "https://www.cheapshark.com/img/stores/icons/2.png" },
  7:  { name: "GOG.com",          icon: "https://www.cheapshark.com/img/stores/icons/6.png" },
  8:  { name: "Origin",           icon: "https://www.cheapshark.com/img/stores/icons/7.png" },
  11: { name: "Humble Store",     icon: "https://www.cheapshark.com/img/stores/icons/10.png" },
  15: { name: "Fanatical",        icon: "https://www.cheapshark.com/img/stores/icons/14.png" },
  21: { name: "WinGameStore",     icon: "https://www.cheapshark.com/img/stores/icons/20.png" },
  23: { name: "GameBillet",       icon: "https://www.cheapshark.com/img/stores/icons/22.png" },
  25: { name: "Epic Games Store", icon: "https://www.cheapshark.com/img/stores/icons/24.png" },
  27: { name: "Games Planet",     icon: "https://www.cheapshark.com/img/stores/icons/26.png" },
  29: { name: "IndieGala",        icon: "https://www.cheapshark.com/img/stores/icons/28.png" },
  35: { name: "Instant Gaming",   icon: "https://www.cheapshark.com/img/stores/icons/34.png" },
};

const POPULAR = ["Elden Ring", "Baldur's Gate 3", "Cyberpunk 2077"];
const POPULAR_THUMBS = {
  "Elden Ring":       "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg",
  "Baldur's Gate 3":  "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg",
  "Cyberpunk 2077":   "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
};

const pct = (n, s) => Math.round(((n - s) / n) * 100);
const fmt = (v) => `$${parseFloat(v).toFixed(2)}`;

function Badge({ discount }) {
  if (!discount || discount <= 0) return null;
  return (
    <span style={{background:"#7c3aed",color:"#fff",fontSize:11,fontWeight:700,padding:"2px 7px",borderRadius:6,whiteSpace:"nowrap"}}>
      -{discount}%
    </span>
  );
}

function StoreRow({ deal, index, affiliateTag }) {
  const store = STORES[deal.storeID] || { name:`Store ${deal.storeID}`, icon:null };
  const disc = pct(deal.normalPrice, deal.salePrice);
  const link = `${AFFILIATE_BASE}${deal.dealID}${affiliateTag ? `&ref=${affiliateTag}` : ""}`;
  return (
    <div style={{display:"flex",alignItems:"center",gap:12,padding:"12px 0",borderBottom:"1px solid rgba(255,255,255,0.05)",animation:`fadeUp .35s ease both`,animationDelay:`${index*.06}s`}}>
      <div style={{width:32,height:32,borderRadius:8,background:"rgba(255,255,255,0.07)",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
        {store.icon ? <img src={store.icon} alt={store.name} style={{width:24,height:24,objectFit:"contain"}} /> : <span style={{fontSize:16}}>🏪</span>}
      </div>
      <span style={{flex:1,fontSize:13,color:"#e2e8f0",fontWeight:500}}>{store.name}</span>
      {disc > 0 && <span style={{fontSize:12,fontWeight:700,color:"#a78bfa"}}>-{disc}%</span>}
      <span style={{fontSize:14,fontWeight:700,color:"#fff",minWidth:52,textAlign:"right"}}>{fmt(deal.salePrice)}</span>
      <a href={link} target="_blank" rel="noopener noreferrer" style={{width:30,height:30,borderRadius:8,background:"#7c3aed",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:16,textDecoration:"none",flexShrink:0}}>›</a>
    </div>
  );
}

function HomeScreen({ onSearch, bestDeal, bestDealTitle }) {
  const [q, setQ] = useState("");
  return (
    <div style={{padding:"0 20px 100px"}}>
      <div style={{padding:"28px 0 20px"}}>
        <h1 style={{margin:0,fontSize:26,fontWeight:800,color:"#fff",lineHeight:1.2}}>
          Game<span style={{color:"#7c3aed"}}>Deals</span>
        </h1>
        <p style={{margin:"6px 0 0",fontSize:13,color:"#94a3b8"}}>Find the cheapest place to buy your next game</p>
      </div>
      <div style={{display:"flex",gap:10,alignItems:"center",background:"#1e2130",borderRadius:14,padding:"10px 14px",border:"1px solid rgba(255,255,255,0.07)",marginBottom:28}}>
        <span style={{color:"#64748b",fontSize:16}}>🔍</span>
        <input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&q.trim()&&onSearch(q.trim())} placeholder="Search for games..." style={{flex:1,background:"transparent",border:"none",color:"#e2e8f0",fontSize:14,outline:"none"}} />
        <button onClick={()=>q.trim()&&onSearch(q.trim())} style={{width:34,height:34,borderRadius:10,background:"#7c3aed",border:"none",color:"#fff",fontSize:20,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>›</button>
      </div>
      <div style={{marginBottom:28}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <span style={{fontWeight:700,fontSize:15,color:"#fff"}}>Popular Searches</span>
          <span style={{fontSize:12,color:"#7c3aed",fontWeight:600}}>View all</span>
        </div>
        <div style={{display:"flex",gap:12,overflowX:"auto",paddingBottom:4}}>
          {POPULAR.map(g=>(
            <button key={g} onClick={()=>onSearch(g)} style={{flexShrink:0,width:110,borderRadius:12,overflow:"hidden",border:"none",cursor:"pointer",background:"transparent",padding:0,position:"relative"}}>
              <img src={POPULAR_THUMBS[g]} alt={g} style={{width:"100%",height:70,objectFit:"cover",display:"block",borderRadius:12}} />
              <div style={{position:"absolute",bottom:0,left:0,right:0,background:"linear-gradient(transparent,rgba(0,0,0,0.85))",padding:"18px 6px 6px",borderRadius:"0 0 12px 12px"}}>
                <span style={{color:"#fff",fontSize:10,fontWeight:700}}>{g}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
      {bestDeal && (
        <div style={{marginBottom:28}}>
          <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:12}}>
            <span>🔥</span><span style={{fontWeight:700,fontSize:15,color:"#fff"}}>Best Deal Today</span>
          </div>
          <div style={{background:"#1e2130",borderRadius:16,padding:14,display:"flex",alignItems:"center",gap:12,border:"1px solid rgba(255,255,255,0.07)"}}>
            {bestDeal.thumb && <img src={bestDeal.thumb} alt={bestDealTitle} style={{width:56,height:56,borderRadius:10,objectFit:"cover"}} />}
            <div style={{flex:1}}>
              <div style={{fontWeight:700,fontSize:14,color:"#fff",marginBottom:3}}>{bestDealTitle}</div>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <span style={{textDecoration:"line-through",color:"#64748b",fontSize:12}}>{fmt(bestDeal.normalPrice)}</span>
                <span style={{fontWeight:800,fontSize:15,color:"#fff"}}>{fmt(bestDeal.salePrice)}</span>
              </div>
              <div style={{fontSize:11,color:"#94a3b8",marginTop:2}}>at {STORES[bestDeal.storeID]?.name||"a store"}</div>
            </div>
            <Badge discount={pct(bestDeal.normalPrice,bestDeal.salePrice)} />
          </div>
        </div>
      )}
      <div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <span style={{fontWeight:700,fontSize:15,color:"#fff"}}>Top Stores</span>
          <span style={{fontSize:12,color:"#7c3aed",fontWeight:600}}>View all</span>
        </div>
        <div style={{display:"flex",gap:12,overflowX:"auto",paddingBottom:4}}>
          {[1,35,25,7,3].map(id=>{
            const s=STORES[id]; if(!s) return null;
            return (
              <div key={id} style={{flexShrink:0,display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
                <div style={{width:56,height:56,borderRadius:14,background:"#1e2130",border:"1px solid rgba(255,255,255,0.07)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <img src={s.icon} alt={s.name} style={{width:32,height:32,objectFit:"contain"}} />
                </div>
                <span style={{fontSize:10,color:"#94a3b8",textAlign:"center",maxWidth:60}}>{s.name.split(" ")[0]}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function SearchScreen({ query, onBack, affiliateTag }) {
  const [deals, setDeals] = useState([]);
  const [gameInfo, setGameInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [sortBy, setSortBy] = useState("price");

  useEffect(()=>{
    let cancelled=false;
    async function load(){
      setLoading(true);setError("");setDeals([]);setGameInfo(null);
      try {
        const r1=await fetch(`https://www.cheapshark.com/api/1.0/games?title=${encodeURIComponent(query)}&limit=5`);
        const list=await r1.json();
        if(!list.length){setError("No games found.");setLoading(false);return;}
        const game=list[0];
        const r2=await fetch(`https://www.cheapshark.com/api/1.0/games?id=${game.gameID}`);
        const data=await r2.json();
        if(cancelled)return;
        setGameInfo({title:game.external,thumb:game.thumb,...data.info});
        setDeals([...(data.deals||[])].sort((a,b)=>parseFloat(a.salePrice)-parseFloat(b.salePrice)));
      } catch { setError("Something went wrong."); }
      finally { if(!cancelled) setLoading(false); }
    }
    load();
    return()=>{cancelled=true;};
  },[query]);

  const sorted=[...deals].sort((a,b)=>sortBy==="price"?parseFloat(a.salePrice)-parseFloat(b.salePrice):pct(b.normalPrice,b.salePrice)-pct(a.normalPrice,a.salePrice));
  const visible=showAll?sorted:sorted.slice(0,5);
  const best=sorted[0];

  return (
    <div style={{padding:"0 20px 100px"}}>
      <div style={{padding:"20px 0 16px",display:"flex",alignItems:"center",gap:12}}>
        <button onClick={onBack} style={{background:"rgba(255,255,255,0.07)",border:"none",borderRadius:10,color:"#fff",width:34,height:34,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center"}}>‹</button>
        <h2 style={{margin:0,fontSize:18,fontWeight:700,color:"#fff"}}>Search Results</h2>
      </div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",background:"#1e2130",borderRadius:12,padding:"10px 14px",border:"1px solid rgba(255,255,255,0.07)",marginBottom:20}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <span style={{color:"#64748b"}}>🔍</span>
          <span style={{fontSize:14,color:"#e2e8f0"}}>{query}</span>
        </div>
        <button onClick={onBack} style={{background:"none",border:"none",color:"#64748b",fontSize:18,cursor:"pointer"}}>✕</button>
      </div>
      {loading && (
        <div style={{textAlign:"center",padding:"60px 0"}}>
          <div style={{width:40,height:40,border:"3px solid rgba(124,58,237,0.3)",borderTopColor:"#7c3aed",borderRadius:"50%",margin:"0 auto 12px",animation:"spin .8s linear infinite"}}/>
          <p style={{color:"#64748b",fontSize:13}}>Finding best deals…</p>
        </div>
      )}
      {error && <div style={{background:"rgba(239,68,68,0.1)",border:"1px solid rgba(239,68,68,0.2)",borderRadius:12,padding:16,color:"#fca5a5",fontSize:13,textAlign:"center"}}>{error}</div>}
      {!loading && gameInfo && (
        <>
          <div style={{marginBottom:24}}>
            <span style={{fontSize:12,color:"#94a3b8",fontWeight:600,letterSpacing:.5,textTransform:"uppercase"}}>Best Match</span>
            <div style={{marginTop:10,background:"#1e2130",borderRadius:16,border:"1px solid rgba(255,255,255,0.07)",overflow:"hidden"}}>
              <div style={{display:"flex",gap:12,padding:14}}>
                <img src={gameInfo.thumb} alt={gameInfo.title} style={{width:72,height:72,borderRadius:10,objectFit:"cover",flexShrink:0}} />
                <div style={{flex:1}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                    <div>
                      <div style={{fontWeight:800,fontSize:15,color:"#fff"}}>{gameInfo.title}</div>
                      <div style={{fontSize:11,color:"#64748b",marginTop:2}}>Base Game</div>
                    </div>
                    {best && <Badge discount={pct(best.normalPrice,best.salePrice)} />}
                  </div>
                  {best && (
                    <div style={{marginTop:8,display:"flex",alignItems:"center",gap:8}}>
                      <span style={{fontWeight:800,fontSize:18,color:"#fff"}}>{fmt(best.salePrice)}</span>
                      <span style={{textDecoration:"line-through",color:"#64748b",fontSize:12}}>{fmt(best.normalPrice)}</span>
                    </div>
                  )}
                  {best && (
                    <div style={{display:"flex",alignItems:"center",gap:6,marginTop:4}}>
                      {STORES[best.storeID]?.icon && <img src={STORES[best.storeID].icon} alt="" style={{width:14,height:14}} />}
                      <span style={{fontSize:12,color:"#94a3b8"}}>{STORES[best.storeID]?.name||"Store"}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <span style={{fontSize:14,fontWeight:700,color:"#fff"}}>All Stores ({deals.length})</span>
            <div style={{display:"flex",gap:6}}>
              {["price","discount"].map(s=>(
                <button key={s} onClick={()=>setSortBy(s)} style={{background:sortBy===s?"#7c3aed":"rgba(255,255,255,0.07)",border:"none",borderRadius:8,color:"#fff",fontSize:11,fontWeight:600,padding:"5px 10px",cursor:"pointer"}}>
                  {s==="price"?"Lowest Price":"Best Discount"}
                </button>
              ))}
            </div>
          </div>
          <div style={{background:"#1e2130",borderRadius:16,padding:"0 14px",border:"1px solid rgba(255,255,255,0.07)"}}>
            {visible.map((deal,i)=><StoreRow key={deal.dealID} deal={deal} index={i} affiliateTag={affiliateTag} />)}
          </div>
          {deals.length>5 && (
            <button onClick={()=>setShowAll(!showAll)} style={{width:"100%",marginTop:12,background:"transparent",border:"1px solid rgba(124,58,237,0.4)",borderRadius:14,color:"#a78bfa",fontSize:13,fontWeight:600,padding:"13px 0",cursor:"pointer"}}>
              {showAll?`Show less`:`View all ${deals.length} stores`}
            </button>
          )}
        </>
      )}
    </div>
  );
}

function WishlistScreen() {
  return (
    <div style={{padding:"28px 20px",textAlign:"center"}}>
      <div style={{fontSize:56,marginBottom:16}}>🤍</div>
      <h2 style={{color:"#fff",margin:"0 0 8px"}}>Your Wishlist</h2>
      <p style={{color:"#64748b",fontSize:14}}>Save games here to track prices over time.</p>
    </div>
  );
}

function AlertsScreen() {
  const [alerts, setAlerts] = useState([
    {title:"Elden Ring",      target:"$30.00",current:"$41.99",thumb:POPULAR_THUMBS["Elden Ring"],     on:true},
    {title:"Cyberpunk 2077",  target:"$20.00",current:"$24.99",thumb:POPULAR_THUMBS["Cyberpunk 2077"], on:false},
    {title:"Baldur's Gate 3", target:"$35.00",current:"$59.99",thumb:POPULAR_THUMBS["Baldur's Gate 3"],on:true},
  ]);
  const toggle=i=>setAlerts(a=>a.map((x,j)=>j===i?{...x,on:!x.on}:x));
  return (
    <div style={{padding:"0 20px 100px"}}>
      <div style={{padding:"28px 0 20px"}}>
        <h2 style={{margin:0,fontSize:22,fontWeight:800,color:"#fff"}}>Price Alerts</h2>
      </div>
      <div style={{display:"flex",gap:4,marginBottom:20}}>
        {["My Alerts","History"].map((t,i)=>(
          <button key={t} style={{flex:1,background:"transparent",border:"none",borderBottom:i===0?"2px solid #7c3aed":"2px solid rgba(255,255,255,0.1)",color:i===0?"#fff":"#64748b",fontWeight:700,fontSize:14,padding:"10px 0",cursor:"pointer"}}>{t}</button>
        ))}
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        {alerts.map((a,i)=>(
          <div key={i} style={{background:"#1e2130",borderRadius:16,padding:14,display:"flex",alignItems:"center",gap:12,border:"1px solid rgba(255,255,255,0.07)"}}>
            <img src={a.thumb} alt={a.title} style={{width:48,height:48,borderRadius:10,objectFit:"cover"}} />
            <div style={{flex:1}}>
              <div style={{fontWeight:700,fontSize:14,color:"#fff"}}>{a.title}</div>
              <div style={{fontSize:12,color:"#64748b",marginTop:2}}>Target: {a.target}</div>
              <div style={{fontSize:12,color:"#94a3b8"}}>Current: {a.current}</div>
            </div>
            <div onClick={()=>toggle(i)} style={{width:44,height:24,borderRadius:12,background:a.on?"#7c3aed":"#374151",position:"relative",cursor:"pointer",transition:"background .2s"}}>
              <div style={{position:"absolute",top:2,left:a.on?22:2,width:20,height:20,borderRadius:"50%",background:"#fff",transition:"left .2s"}}/>
            </div>
          </div>
        ))}
      </div>
      <button style={{width:"100%",marginTop:20,background:"#7c3aed",border:"none",borderRadius:14,color:"#fff",fontSize:14,fontWeight:700,padding:"15px 0",cursor:"pointer",boxShadow:"0 4px 20px rgba(124,58,237,0.4)"}}>
        🔔 Create New Alert
      </button>
    </div>
  );
}

function ProfileScreen({ affiliateTag, setAffiliateTag }) {
  return (
    <div style={{padding:"28px 20px 100px"}}>
      <h2 style={{margin:"0 0 24px",fontSize:22,fontWeight:800,color:"#fff"}}>Profile</h2>
      <div style={{background:"#1e2130",borderRadius:16,padding:20,border:"1px solid rgba(255,255,255,0.07)"}}>
        <h3 style={{margin:"0 0 12px",fontSize:14,color:"#a78bfa",textTransform:"uppercase",letterSpacing:1}}>Affiliate Settings</h3>
        <label style={{fontSize:13,color:"#94a3b8",display:"block",marginBottom:8}}>Your Affiliate Tag</label>
        <input value={affiliateTag} onChange={e=>setAffiliateTag(e.target.value)} placeholder="e.g. mygame-20" style={{width:"100%",background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:10,padding:"12px 14px",color:"#f1f5f9",fontSize:14,outline:"none",boxSizing:"border-box"}} />
        <p style={{margin:"8px 0 0",fontSize:12,color:"#475569"}}>Automatically added to every deal link so you earn commissions.</p>
      </div>
    </div>
  );
}

function NavBar({ active, onChange }) {
  const tabs=[{id:"home",label:"Home",icon:"🏠"},{id:"search",label:"Search",icon:"🔍"},{id:"wishlist",label:"Wishlist",icon:"🤍"},{id:"alerts",label:"Alerts",icon:"🔔"},{id:"profile",label:"Profile",icon:"👤"}];
  return (
    <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:"rgba(10,11,20,0.97)",backdropFilter:"blur(20px)",borderTop:"1px solid rgba(255,255,255,0.07)",display:"flex",padding:"10px 0 20px",zIndex:100}}>
      {tabs.map(t=>(
        <button key={t.id} onClick={()=>onChange(t.id)} style={{flex:1,background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:4,padding:0}}>
          <span style={{fontSize:20}}>{t.icon}</span>
          <span style={{fontSize:10,fontWeight:600,color:active===t.id?"#7c3aed":"#475569"}}>{t.label}</span>
          {active===t.id && <div style={{width:4,height:4,borderRadius:"50%",background:"#7c3aed"}}/>}
        </button>
      ))}
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [affiliateTag, setAffiliateTag] = useState("");
  const [bestDeal, setBestDeal] = useState(null);
  const [bestDealTitle, setBestDealTitle] = useState("");

  useEffect(()=>{
    fetch("https://www.cheapshark.com/api/1.0/deals?sortBy=Deal+Rating&pageSize=1")
      .then(r=>r.json())
      .then(data=>{if(data[0]){setBestDeal(data[0]);setBestDealTitle(data[0].title);}})
      .catch(()=>{});
  },[]);

  const handleSearch=q=>{setSearchQuery(q);setScreen("results");};
  const activeTab=screen==="results"?"search":screen;

  return (
    <div style={{minHeight:"100vh",background:"#0a0b14",fontFamily:"'DM Sans',sans-serif",color:"#f1f5f9",maxWidth:430,margin:"0 auto",position:"relative",overflowX:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        *{box-sizing:border-box}
        input::placeholder{color:#475569}
        input:focus{outline:none}
        ::-webkit-scrollbar{display:none}
      `}</style>
      {screen==="home"    &&<HomeScreen   onSearch={handleSearch} bestDeal={bestDeal} bestDealTitle={bestDealTitle}/>}
      {screen==="search"  &&<HomeScreen   onSearch={handleSearch} bestDeal={bestDeal} bestDealTitle={bestDealTitle}/>}
      {screen==="results" &&<SearchScreen query={searchQuery} onBack={()=>setScreen("home")} affiliateTag={affiliateTag}/>}
      {screen==="wishlist"&&<WishlistScreen/>}
      {screen==="alerts"  &&<AlertsScreen/>}
      {screen==="profile" &&<ProfileScreen affiliateTag={affiliateTag} setAffiliateTag={setAffiliateTag}/>}
      <NavBar active={activeTab} onChange={setScreen}/>
    </div>
  );
}
