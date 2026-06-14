import { db } from './firebase-config.js';
import { collection, addDoc, onSnapshot, doc, updateDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

document.getElementById('addStudentForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
        name: document.getElementById('studentName').value,
        studentId: document.getElementById('studentId').value,
        roomNo: document.getElementById('roomNo').value,
        bedNo: document.getElementById('bedNo').value,
        status: 'occupied',
        allocatedDate: new Date().toISOString()
    };
    
    await addDoc(collection(db, 'beds'), data);
    document.getElementById('addStudentForm').reset();
});

// Real-time room updates
onSnapshot(collection(db, 'beds'), (snapshot) => {
    const tbody = document.querySelector('#roomsTable tbody');
    tbody.innerHTML = '';
    
    snapshot.docs.forEach(doc => {
        const bed = doc.data();
        // Add row to table (simplified)
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${bed.roomNo}</td>
            <td>${bed.bedNo} - ${bed.name || 'Vacant'}</td>
            <td colspan="3"></td>
            <td>${bed.status}</td>
        `;
    });
});