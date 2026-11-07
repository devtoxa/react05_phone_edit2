
import { useState } from 'react'
import './App.css'
import Insert from './component/Insert'
import List from './component/List'

function App() {
  // 1. 상태(state) 관리
  const [contacts, setContacts] = useState([
    { id: 1, name: '홍길동', phone: '010-2222-3333' },
    { id: 2, name: '김자바', phone: '010-9999-8888' }
  ])
  const [editingId, setEditingId] = useState(null)
  // 2. 추가 핸들러
  const handleAddContact = (form) => {
    const newContact = {
      id: Date.now(),
      name: form.name,
      phone: form.phone
    }
    setContacts([...contacts, newContact]) //기존 데이터 + 추가 데이터
    console.log(newContact)
  }
  //3.삭제 핸들러
  //삭제
  const handleDeleteContact = (id) => {
    setContacts(contacts.filter((contact) => contact.id !== id))
  }
  //수정 (수정할 아이디 와 수정할 데이터)
  const onEdit = (id, newContact) => {
    setContacts(contacts.map((contact) => {
      if (contact.id === id) {
        return { ...contact, ...newContact }
      } else {
        return contact
      }
    }))
    setEditingId(null)
  }


  return (
    <div style={{ maxWidth: '400px', margin: '20px auto', fontFamily: 'sans-serif' }}>
      <h2>전화번호부</h2>
      <Insert onCreate={handleAddContact} />
      <List contacts={contacts}
        onDelete={handleDeleteContact}
        editingId={editingId}
        onEdit={onEdit}
        setEditingId={setEditingId} />

    </div>
  )
}

export default App
