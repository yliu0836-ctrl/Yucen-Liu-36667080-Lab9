const { onRequest } = require('firebase-functions/v2/https')
const { initializeApp } = require('firebase-admin/app')
const { getFirestore } = require('firebase-admin/firestore')

initializeApp()

exports.countBooks = onRequest({ cors: true }, async (req, res) => {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Only GET requests are supported' })
    return
  }

  try {
    const snapshot = await getFirestore().collection('books').get()
    res.json({ count: snapshot.size, source: 'Firestore books collection' })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Unable to read the books collection' })
  }
})
