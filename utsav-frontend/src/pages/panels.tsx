import {NavLink,useParams} from 'react-router-dom';
import {inr,vendors} from '../data';
type Table={cols:string[];rows:string[][];stats?:[string,string][];note?:string};
const vendorRows=vendors.map(v=>[v.name,v.area,v.verified?'Verified':'Pending KYC',inr(v.price)]);
const bookings={cols:['Booking ID','Event date','Amount','Status'],rows:[['UT-1001','12 Feb 2027',inr(50000),'Pending'],['UT-1002','18 Feb 2027',inr(30000),'Confirmed'],['UT-0990','02 Dec 2026',inr(40000),'Completed']]};
const payments={cols:['Booking ID','Total','Commission (10%)','Vendor advance (30%)'],rows:[['UT-1002',inr(30000),inr(3000),inr(9000)]]};
const tickets={cols:['Ticket','Type','Status'],rows:[['T-21','Refund','Open'],['T-18','Booking','Closed']]};
export const panels:Record<string,Record<string,Table>>={
 account:{bookings,payments:{cols:['Booking ID','Advance (40%)','Status'],rows:[['UT-1002',inr(12000),'Sample: verified']]},tickets},
 vendor:{dashboard:{...bookings,stats:[['3','Bookings'],['1','Pending'],['1','Confirmed']]},services:{cols:['Vendor','Area','Status','Price'],rows:vendorRows.slice(0,1)},availability:{cols:['Date','State'],rows:[['12 Feb 2027','Pending'],['18 Feb 2027','Booked']]},bookings:{...bookings,note:'Confirmed booking cancel nahi hoti; Admin se cancellation request karni hogi.'},earnings:payments,support:tickets},
 admin:{overview:{...bookings,stats:[['6','Vendors'],['3','Bookings'],['1','Open tickets']]},vendors:{cols:['Vendor','Area','KYC','From'],rows:vendorRows},bookings,payments,cancellations:{cols:['Booking ID','By','Rule'],rows:[['UT-1002','Vendor','Full advance refund if approved'],['UT-1001','Customer','Charge only as published policy and law permit']]},complaints:tickets}
};
export function Panel({area}:{area:string}){const tabs=panels[area];const tab=useParams().tab??Object.keys(tabs)[0];const t=tabs[tab];
  return <section className="sec c side"><nav>{Object.keys(tabs).map(k=><NavLink key={k} to={`/${area}/${k}`} style={{textTransform:'capitalize'}}>{k}</NavLink>)}</nav><div>{!t?<p>Page not found.</p>:<><h2 style={{textTransform:'capitalize'}}>{tab}</h2>{t.stats&&<div className="g3">{t.stats.map(([n,l])=><div className="card pad" key={l}><h2>{n}</h2><p>{l}</p></div>)}</div>}{t.note&&<p>{t.note}</p>}<div className="scroll"><table><thead><tr>{t.cols.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{t.rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div><p className="note">Sample data.</p></>}</div></section>}
