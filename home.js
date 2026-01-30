// Select elements
const loginContainer = document.getElementById("login-container");
const profileContainer = document.getElementById("profile-container");
const userNameSpan = document.getElementById("userName");
const userEmailSpan = document.getElementById("userEmail");

const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const googleBtn = document.getElementById("googleSignIn");
const logoutBtn = document.getElementById("logoutBtn");

// Sign up with email & password
signupBtn.addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  auth.createUserWithEmailAndPassword(email, password)
      .then((userCredential) => {
          console.log("Signed Up:", userCredential.user);
      })
      .catch((error) => alert(error.message));
});

// Login with email & password
loginBtn.addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  auth.signInWithEmailAndPassword(email, password)
      .then((userCredential) => {
          console.log("Logged In:", userCredential.user);
      })
      .catch((error) => alert(error.message));
});

// Sign in with Google
googleBtn.addEventListener("click", () => {
  auth.signInWithPopup(googleProvider)
      .then((result) => console.log("Google Sign-In:", result.user))
      .catch((error) => alert(error.message));
});

// Log out
logoutBtn.addEventListener("click", () => {
  auth.signOut();
});

// Listen for auth state changes
auth.onAuthStateChanged((user) => {
  if (user) {
    // Show profile
    loginContainer.style.display = "none";
    profileContainer.style.display = "block";
    userNameSpan.textContent = user.displayName || "User";
    userEmailSpan.textContent = user.email;
  } else {
    // Show login
    loginContainer.style.display = "block";
    profileContainer.style.display = "none";
  }
});
