import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, House, UserRound, BookOpen, Dumbbell, ChartNoAxesColumnIncreasing, Users, Swords, Trophy, Gift, MessageCircle, Bot, Sparkles, LogIn } from "lucide-react";

const primary = [
  ["/profile","Cá nhân",UserRound], ["/knowledge","Kiến thức",BookOpen],
  ["/practice","Luyện tập",Dumbbell], ["/evaluation","Đánh giá",ChartNoAxesColumnIncreasing],
  ["/friends","Bạn bè",Users], ["/competition","Thi đấu",Swords]
];
const side = [
  ["/leaderboard","Bảng xếp hạng",Trophy], ["/rewards","Đổi quà",Gift],
  ["/assistant","Trợ lý ảo",Bot], ["/character","Nhân vật",Sparkles]
];
export function AppShell({children}) {
  const [open,setOpen] = useState(false);
  const location = useLocation();
  const linkClass = ({isActive}) => `nav-link${isActive ? " active" : ""}`;
  return <div className="site-shell">
    <header className="mobile-header">
      <button className="icon-button" onClick={()=>setOpen(!open)} aria-label={open?"Đóng menu":"Mở menu"}>{open?<X/>:<Menu/>}</button>
      <NavLink to="/" className="brand">Cicero&Co</NavLink>
      <NavLink to="/profile" className="icon-button" aria-label="Cá nhân"><UserRound/></NavLink>
    </header>
    <aside className={`sidebar ${open?"sidebar-open":""}`}>
      <NavLink to="/" className="brand brand-side" onClick={()=>setOpen(false)}>Cicero&Co</NavLink>
      <div className="side-links">
        {side.map(([to,label,Icon])=><NavLink key={to} to={to} className="side-pill" onClick={()=>setOpen(false)}><Icon size={18}/><span>{label}</span></NavLink>)}
      </div>
      <div className="sidebar-bottom">
        <div className="mini-cloud">☁️ ✨</div>
        <p>Cùng Cicero tự tin<br/>tỏa sáng mỗi ngày!</p>
        <NavLink to="/feedback" className="feedback-shortcut" onClick={()=>setOpen(false)}><MessageCircle size={16}/> Góp ý</NavLink>
      </div>
    </aside>
    {open && <button className="mobile-scrim" onClick={()=>setOpen(false)} aria-label="Đóng menu"/>}
    <div className="main-area">
      <nav className="top-nav" aria-label="Điều hướng chính">
        {primary.map(([to,label,Icon])=><NavLink key={to} to={to} className={linkClass}><Icon size={16}/><span>{label}</span></NavLink>)}
        <NavLink to="/auth" className="login-link"><LogIn size={16}/> Đăng nhập</NavLink>
      </nav>
      <main key={location.pathname} className="page-content">{children}</main>
      <footer className="site-footer">Cicero&Co <span>•</span> Học tự tin – Nói tỏa sáng</footer>
    </div>
  </div>;
}