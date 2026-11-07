
import { useState } from 'react'
import './App.css'

function App() {
  // 1. 상태(state) 관리
  const [contacts, setContacts] = useState([
    {id : 1 , name :'홍길동', phone : '010-2222-3333'},
    {id : 2 , name :'김자바', phone : '010-9999-8888'}
  ]) 

  const [form, setForm] = useState({name : '', phone : ''})
  //입력 내용
  const handleInputChange = (e) =>{
    setForm({
      ...form,
      [e.target.name] : e.target.value
    })

  }
  //추가
  const handleAddContact = (e) => {
    e.preventDefault();
    if(!form.name.trim()  || !form.phone.trim()) return;  //빈 값 추가안됨
    const newContact  ={
      id: Date.now(),
      name : form.name, 
      phone: form.phone
    }
    console.log(newContact)
    setContacts([...contacts, newContact]) //기존 데이터 + 추가 데이터
    setForm({name : '', phone : ''}) //입력폼 초기화
  }

  //삭제
  const handleDeleteContact =(id) =>{
    setContacts(contacts.filter((contact)=> contact.id  !==id))
  }

  return(
    <div style={{maxWidth : '400px', margin:'20px auto', fontFamily : 'sans-serif'}}>
      <h2>전화번호부</h2>
      {/* 연락처 입력폼 */}
      <form onSubmit={handleAddContact} style={{marginBottom : '15px'}}>
        <input type='text' name='name' placeholder='이름'
               onChange={handleInputChange}  value={form.name}
               style={{marginRight : '5px' , padding : '5px'}}
        />
        <input type='text' name='phone' placeholder='전화번호' 
               onChange={handleInputChange} value={form.phone}
               style={{marginRight : '5px' , padding : '5px'}}
        />
        <button type='submit' style={{ padding : '5px 10px'}}>추가</button>
      </form>

      {/* 연락처 목록 출력 */}
      <ul style={{listStyle : 'none', padding : 0}}>
        {
          contacts.map((contact)=>(
            <li key = {contact.id} 
               style={{
                display : 'flex', 
                justifyContent : 'center',
                alignItems : 'center',
                padding : '8px',
                borderBottom : '1px solide #ddd'
                }}>
              <span>
                <strong> {contact.name}</strong> 
                     :  {contact.phone}
              </span>
              <button onClick={()=>handleDeleteContact(contact.id)}
              style={{color : 'red' , cursor :'pointer'}}>삭제</button>
           </li>
          ))
        }
        
      </ul>
    </div>
  )
}

export default App
