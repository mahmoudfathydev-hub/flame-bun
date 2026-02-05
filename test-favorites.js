// Test script to verify favorites functionality
// Run this in browser console on the favorites page

// Test 1: Add some favorites manually
localStorage.setItem("favorites", JSON.stringify([1, 2, 3]));

// Test 2: Clear favorites
// localStorage.removeItem("favorites");

// Test 3: Check current favorites
console.log("Current favorites:", localStorage.getItem("favorites"));

// Test 4: Reload the page after setting favorites to see if they appear
