import { useState } from "react";

function Insert({onCreate}){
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
   
   onCreate(form)
   setForm({name : '', phone : ''}) //입력폼 초기화
  }

  return(
    <div>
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
    </div>

  )
}
export default Insert