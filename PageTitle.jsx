import React from "react";
export default function PageTitle({eyebrow="CICERO&CO",title,subtitle,children}) {
  return <div className="page-title"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{subtitle&&<p>{subtitle}</p>}</div>{children}</div>;
}