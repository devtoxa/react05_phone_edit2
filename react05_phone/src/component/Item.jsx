import { useState } from "react"

function Item({contact,handleDeleteContact,onEdit,isEditing,setEditingId}) {
  const [editForm, setEditForm] = useState({
    name :contact.name,
    phone : contact.phone
  }) 

  const handleEditChange = (e) =>{
    setEditForm({
      ...editForm,
      [e.target.name] : e.target.value
    })
  }
  //수정완료
  const handleEditSubmit = (e)=>{
    e.preventDefault();
    if(editForm.name.trim() ==='' || editForm.phone.trim()==='') {
      alert('수정할 내용을 넣어주세요')
      return;  //빈 값 추가안됨
    }
   onEdit(contact.id, editForm)
  }
  //수정모드 ==> 수정값을 가지고 
   const startEditing = ()=>{
    setEditForm({
       name :contact.name,
       phone : contact.phone
    })
    setEditingId(contact.id)
  }
  return(
    <div>
    {isEditing ?
         (
          <form onSubmit={handleEditSubmit}>
            <div>
              이름
              <input name="name" placeholder="이름"  value={editForm.name}
              onChange={handleEditChange}/>
            </div>
            <div>
              전화번호
              <input name="phone" placeholder="전화번호"  value={editForm.phone}
              onChange={handleEditChange}/>
            </div>
            <button type="submit">수정</button>
            <button type="button">취소</button>
          </form>
         )  : (
            <div>
              <h3>{contact.name}</h3>
              <p> {contact.phone}</p>
              <button 
               style={{color : 'black' , cursor :'pointer'}}
              onClick={startEditing}>Edit</button>
               <button onClick={()=>handleDeleteContact(contact.id)}
              style={{color : 'red' , cursor :'pointer'}}>DELETE</button>
            </div>
         ) 
       
    }
      {/* <div key = {contact.id} 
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
           </div> */}
    </div>
  )
}

export default Item