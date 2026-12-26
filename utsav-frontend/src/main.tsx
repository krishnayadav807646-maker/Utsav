import {StrictMode,useState,type ReactNode} from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter,Link,Route,Routes,useLocation} from 'react-router-dom';
import {motion,MotionConfig} from 'framer-motion';
import {Home,Vendors,Detail,Book,Login,Support} from './pages/customer';
import {Panel} from './pages/panels';
import './styles.css';
// UI preview only. Real authorization must be enforced by the backend.
function Guard({role,children}:{role:string;children:ReactNode}){const[ok,set]=useState(false);
  if(ok||(import.meta.env.DEV&&sessionStorage.getItem(role)))return <>{children}</>;
  return <section className="sec c"><h2>{role} login required</h2><Link className="btn" to="/login">Login</Link> {import.meta.env.DEV&&<button className="btn navy" onClick={()=>{sessionStorage.setItem(role,'1');set(true)}}>Dev preview</button>}</section>}
const guard=(role:string,area:string)=><Guard key={role} role={role}><Panel area={area}/></Guard>;
function App(){const{pathname}=useLocation();return <><header><div className="c nav"><Link className="brand" to="/">utsav<i>.</i></Link><nav className="menu"><Link to="/vendors">Find Vendors</Link><Link to="/support">Support</Link><Link to="/account">My Account</Link><Link to="/vendor">Vendor</Link><Link to="/admin">Admin</Link></nav><Link className="btn" to="/login">Login</Link></div></header>
<motion.main key={pathname} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}><Routes><Route path="/" element={<Home/>}/><Route path="/vendors" element={<Vendors/>}/><Route path="/vendors/:id" element={<Detail/>}/><Route path="/book/:id" element={<Book/>}/><Route path="/login" element={<Login/>}/><Route path="/support" element={<Support/>}/><Route path="/account/:tab?" element={guard('customer','account')}/><Route path="/vendor/:tab?" element={guard('vendor','vendor')}/><Route path="/admin/:tab?" element={guard('admin','admin')}/><Route path="*" element={<section className="sec c">Page not found.</section>}/></Routes></motion.main>
<footer><p className="c note">© 2026 Utsav, Faridabad</p></footer></>}
createRoot(document.getElementById('root')!).render(<StrictMode><HashRouter><MotionConfig reducedMotion="user"><App/></MotionConfig></HashRouter></StrictMode>);
