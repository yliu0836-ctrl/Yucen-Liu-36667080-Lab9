<template>
  <div>
    <h1>Add Book</h1>
    <form @submit.prevent="addBook">
      <p>
        <label>ISBN: </label>
        <input type="number" v-model="isbn" required />
      </p>
      <p>
        <label>Name: </label>
        <input type="text" v-model="name" required />
      </p>
      <p><button type="submit">Add Book</button></p>
    </form>

    <h2>Books with ISBN &gt; 1000</h2>
    <ul>
      <li v-for="book in books" :key="book.id">
        {{ book.name }} - ISBN: {{ book.isbn }}
        <button @click="updateBook(book.id)">Update</button>
        <button @click="deleteBook(book.id)">Delete</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import db from '@/firebase/init.js'
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  doc,
  updateDoc,
  deleteDoc
} from 'firebase/firestore'

const isbn = ref(null)
const name = ref('')
const books = ref([])

// 查询：where + orderBy + limit
const fetchBooks = async () => {
  const q = query(
    collection(db, 'books'),
    where('isbn', '>', 1000),
    orderBy('isbn', 'desc'),
    limit(5)
  )
  const querySnapshot = await getDocs(q)
  books.value = []
  querySnapshot.forEach((doc) => {
    books.value.push({ id: doc.id, ...doc.data() })
  })
}

// 新增
const addBook = async () => {
  console.log('addBook clicked')
  try {
    await addDoc(collection(db, 'books'), {
      isbn: Number(isbn.value),
      name: name.value
    })
    console.log('Book added successfully!')
    isbn.value = null
    name.value = ''
    fetchBooks()
  } catch (error) {
    console.error('Error adding book:', error)
  }
}

// 更新
const updateBook = async (id) => {
  try {
    await updateDoc(doc(db, 'books', id), { name: 'Updated Book Name' })
    console.log('Book updated!')
    fetchBooks()
  } catch (error) {
    console.error('Error updating book:', error)
  }
}

// 删除
const deleteBook = async (id) => {
  try {
    await deleteDoc(doc(db, 'books', id))
    console.log('Book deleted!')
    fetchBooks()
  } catch (error) {
    console.error('Error deleting book:', error)
  }
}

onMounted(() => {
  fetchBooks()
})
</script>