import { db } from "./firebase-config.js";
// Import the necessary Firestore functions
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// 1. Create an asynchronous function to fetch the data
async function loadDashboardStats() {
  try {
    // Point specifically to the 'dashboard_data' document inside the 'hostel_stats' collection
    const docRef = doc(db, "hostel_stats", "dashboard_data");
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();

      // 2. Update the HTML elements with the data pulled from Firestore
      document.getElementById("totalBeds").innerText = data.total_beds;
      document.getElementById("occupiedBeds").innerText = data.occupied_beds;
      document.getElementById("vacantBeds").innerText = data.vacant_beds;
      document.getElementById("todayAttendance").innerText = data.attendance_percent + "%";

      console.log("Dashboard stats loaded successfully!");
    } else {
      console.log("No such document found in Firestore!");
    }
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
  }
}

// 3. Run the function as soon as the page loads
loadDashboardStats();