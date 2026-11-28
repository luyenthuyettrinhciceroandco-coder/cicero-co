import React from 'react';
import { Home, Camera, ChartNoAxesCombined, Bot, BookOpen, Sparkles, UserRound, Users, Swords, Trophy, Gift, MessageSquare, LogIn, Menu, Bell, Search, ChevronDown, Flower2 } from 'lucide-react';

const navGroups = [
  { title: 'KHÔNG GIAN CỦA BẠN', items: [
    ['home','Trang chủ',Home], ['practice','Luyện tập',Camera], ['evaluation','Đánh giá',ChartNoAxesCombined], ['assistant','Trợ lý ảo',Bot], ['knowledge','Kiến thức',BookOpen], ['character','Nhân vật',Sparkles]
  ]},
  { title: 'KẾT NỐI & PHÁT TRIỂN', items: [
    ['profile','Cá nhân',UserRound], ['friends','Bạn bè',Users], ['competition','Thi đấu',Swords], ['leaderboard','Bảng xếp hạng',Trophy], ['rewards','Đổi quà',Gift], ['feedback','Góp ý',MessageSquare]
  ]}
];
const titles = {home:'Trang chủ',practice:'Luyện tập',evaluation:'Đánh giá',assistant:'Trợ lý ảo',knowledge:'Kiến thức',character:'Nhân vật',profile:'Cá nhân',friends:'Bạn bè',competition:'Thi đấu',leaderboard:'Bảng xếp hạng',rewards:'Đổi quà',feedback:'Góp ý',auth:'Đăng nhập'};
export function Layout({page, onNavigate, children}) {
  const [sidebarOpen,setSidebarOpen]=React.useState(false);
  const [search,setSearch]=React.useState('');
  return <div className="app-shell">
    <aside className={`sidebar ${sidebarOpen?'sidebar-open':''}`}>
      <div className="brand"><div className="brand-mark"><Flower2 size={23}/></div><div><div className="brand-name">Cicero<span>&</span>Co</div><div className="brand-sub">SPEAK WITH CONFIDENCE</div></div></div>
      <button className="profile-mini" onClick={()=>onNavigate('profile')}><div className="avatar">🌷</div><div className="profile-copy"><b>Chào bạn!</b><small>Hành trình của bạn</small></div><ChevronDown size={15}/></button>
      {navGroups.map(group=><section className="nav-group" key={group.title}><div className="nav-caption">{group.title}</div>{group.items.map(([key,label,Icon])=><button key={key} className={`nav-item ${page===key?'active':''}`} onClick={()=>{onNavigate(key);setSidebarOpen(false)}}><Icon size={18} strokeWidth={2}/><span>{label}</span>{key==='practice'&&<span className="nav-dot"/>}</button>)}</section>)}
      <div className="sidebar-bottom"><div className="sidebar-note"><span className="note-flower">✿</span><b>Mỗi ngày một chút,<br/>tự tin hơn thật nhiều.</b><small>You're doing great!</small></div><button className="nav-item" onClick={()=>onNavigate('auth')}><LogIn size={18}/><span>Đăng nhập / Đăng ký</span></button></div>
    </aside>
    {sidebarOpen&&<div className="mobile-shade" onClick={()=>setSidebarOpen(false)}/>}
    <main className="main-area"><header className="topbar"><button className="icon-button mobile-menu" onClick={()=>setSidebarOpen(!sidebarOpen)} aria-label="Mở menu"><Menu size={20}/></button><div className="crumb"><span>Không gian</span><span className="crumb-sep">/</span><b>{titles[page]||'Trang chủ'}</b></div><div className="top-actions"><label className="searchbox"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Tìm kiếm..." aria-label="Tìm kiếm"/></label><button className="icon-button notification" aria-label="Thông báo"><Bell size={18}/><i/></button><button className="top-user" onClick={()=>onNavigate('profile')}><div className="avatar avatar-small">🌷</div><span>Khách</span><ChevronDown size={14}/></button></div></header>
      <div className="page-content">{children}</div><footer className="footer"><span>© 2026 Cicero&Co</span><span>Học cách nói. Tập cách tỏa sáng. <span className="footer-heart">♡</span></span></footer>
    </main>
  </div>
}
export const PageTitle = ({eyebrow,title,description,actions})=><div className="page-title-row"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description&&<p>{description}</p>}</div>{actions&&<div className="title-actions">{actions}</div>}</div>;
