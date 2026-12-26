const BASE=import.meta.env.VITE_API_URL;
export async function api<T>(path:string,body?:unknown):Promise<T>{
  if(!BASE) throw new Error('Backend not connected yet.');
  const token=sessionStorage.getItem('token');
  const res=await fetch(BASE+path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{})},body:body?JSON.stringify(body):undefined}).catch(()=>{throw new Error('Server se connect nahi ho paya.')});
  if(!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}
export const authService={sendOtp:(mobile:string)=>api('/auth/otp/send',{mobile}),verifyOtp:(mobile:string,otp:string)=>api('/auth/otp/verify',{mobile,otp})};
export const bookingService={create:(d:unknown)=>api<{id:string}>('/bookings',d)};
export const paymentService={createOrder:(bookingId:string)=>api(`/bookings/${bookingId}/payment-order`,{})};
export const supportService={create:(d:unknown)=>api('/tickets',d)};
