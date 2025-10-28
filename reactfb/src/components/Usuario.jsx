import React from 'react';
import { db } from '../firebaseConfig.js';
import { collection, onSnapshot, addDoc } from 'firebase/firestore';

export function Usuario() {
    return (
        <div>
            Desde usuario
        </div>
    )
}