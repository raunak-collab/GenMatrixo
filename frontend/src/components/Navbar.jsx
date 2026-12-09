import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
const links = [["Services","services"],["Projects","work"],["Industries","industries"],["Process","process"],["Milestone","milestone"]];
export default function Navbar(){
  const [open,setOpen]=useState(false);
  return <header className="navbar"><nav className="container nav-inner">
    <a className="brand" href="#home"><span className="brand-mark">G</span><span>Gen<span className="brand-blue">matrixo</span></span></a>
    <button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
    <div className={`nav-links ${open?"is-open":""}`}>{links.map(([label,id])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}>{label}</a>)}<a className="btn btn-primary nav-contact" href="#contact" onClick={()=>setOpen(false)}>Let's Talk <ArrowUpRight size={16}/></a></div>
  </nav></header>;
}
