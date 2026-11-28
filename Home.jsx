import React from "react";
import { Link } from "react-router-dom";
import { Mic2, Hand, MessageCircle, ArrowRight, Star, Sparkles } from "lucide-react";
import PageTitle from "../components/PageTitle";
const activities=[
  {to:"/practice?mode=body",icon:"🕺",title:"Luyện ngôn ngữ cơ thể",desc:"Tư thế và cử chỉ tự nhiên"},
  {to:"/practice?mode=expression",icon:"💬",title:"Luyện diễn đạt",desc:"Sắp xếp ý tưởng rõ ràng"},
  {to:"/practice?mode=voice",icon:"🎤",title:"Luyện giọng nói",desc:"Nhịp nói và cách nhấn giọng"}
];
export default function Home(){return <div className="home-page">
  <PageTitle eyebrow="CHÀO MỪNG BẠN ĐẾN VỚI CICERO&CO" title="Hôm nay bạn muốn luyện gì nào?" subtitle="Mỗi lần luyện tập là một bước tiến để bạn tự tin tỏa sáng."/>
  <section className="activity-grid">{activities.map((a,i)=><Link to={a.to} className="activity-card" key={a.title}><span className="activity-art">{a.icon}</span><strong>{a.title}</strong><small>{a.desc}</small><span className="card-arrow"><ArrowRight size={17}/></span></Link>)}</section>
  <section className="home-lower">
    <div className="welcome-art"><div className="sun">☀️</div><div className="cloud cloud-one">☁️</div><div className="cow">🐮</div><div className="star-one">⭐</div><div className="welcome-copy"><span className="eyebrow">GÓC LUYỆN TẬP</span><h2>Chậm mà chắc,<br/>tự tin mỗi ngày!</h2><Link to="/practice" className="button button-primary">Bắt đầu luyện tập <ArrowRight size={17}/></Link></div></div>
    <div className="home-side-stack">
      <div className="soft-card tip-card"><div className="card-icon yellow"><Star/></div><div><b>Mẹo nhỏ hôm nay</b><p>Hãy thử nhìn vào một điểm cố định gần camera để luyện giao tiếp bằng mắt.</p><Link to="/knowledge">Khám phá kiến thức <ArrowRight size={14}/></Link></div></div>
      <div className="soft-card progress-card"><div className="card-icon pink"><Sparkles/></div><div><b>Hành trình của bạn</b><p>Lưu lại mỗi buổi luyện tập để theo dõi sự tiến bộ của mình.</p><Link to="/profile">Xem cá nhân <ArrowRight size={14}/></Link></div></div>
    </div>
  </section>
  <div className="bottom-note">🌙 <span>Hãy là phiên bản tự tin hơn của chính mình!</span> ✨</div>
</div>}