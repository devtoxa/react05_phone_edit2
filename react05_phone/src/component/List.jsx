import Item from "./Item"

function List({contacts,onDelete,editingId,onEdit , setEditingId}){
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
            <li key = {contact.id}>
                <Item  
                contact={contact}
                handleDeleteContact={handleDeleteContact}
                onEdit = {onEdit}
                isEditing={contact.id===editingId }
                setEditingId = {setEditingId} />
            </li>
        ))
        }
        
      </ul>
    </div>

  )
}
export default List