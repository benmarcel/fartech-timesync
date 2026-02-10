import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut 
} from 'firebase/auth';
import { auth } from './firebase';
import api from './api';

export const authService = {
  async register(email, password, firstName, lastName, role) {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    
    // Register in backend
    await api.post('/auth/register', {
      email,
      password,
      firstName,
      lastName,
      role,
      firebaseUid: userCredential.user.uid
    });

    return userCredential.user;
  },

  async login(email, password) {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    
    // Get user profile from backend
    const response = await api.post('/auth/login', {
      firebaseUid: userCredential.user.uid
    });

    return response.data.user;
  },

  async logout() {
    await signOut(auth);
  },

  async getProfile() {
    const response = await api.get('/auth/profile');
    return response.data.user;
  }
};