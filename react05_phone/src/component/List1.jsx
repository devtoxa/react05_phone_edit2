function List({contacts,onDelete}){
  //삭제
  const handleDeleteContact = (id) =>{
      onDelete(id)
  }
  return(
    <div>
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
export default List