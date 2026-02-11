import { db } from '../firebase/config';
import { collection, addDoc, getDocs, doc, updateDoc, getDoc, Timestamp } from 'firebase/firestore';

export interface LearningModule {
    id?: string;
    title: string;
    type: 'linear' | 'complex' | 'immersive';
    status: 'Draft' | 'Published' | 'Private';
    lastModified: Timestamp;
    content: {
        blocks?: any[];
        title?: string;
        description?: string;
        // For Complex Editor
        scenes?: any[];
        timeline?: any[];
    };
}

const MODULES_COLLECTION = 'learning_modules';

export const saveModule = async (moduleData: Partial<LearningModule>, id?: string) => {
    try {
        if (id) {
            const docRef = doc(db, MODULES_COLLECTION, id);
            await updateDoc(docRef, {
                ...moduleData,
                lastModified: Timestamp.now()
            });
            return id;
        } else {
            const docRef = await addDoc(collection(db, MODULES_COLLECTION), {
                ...moduleData,
                lastModified: Timestamp.now()
            });
            return docRef.id;
        }
    } catch (e) {
        console.error("Error saving document: ", e);
        throw e;
    }
};

export const getModules = async () => {
    try {
        const querySnapshot = await getDocs(collection(db, MODULES_COLLECTION));
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as LearningModule[];
    } catch (e) {
        console.error("Error getting documents: ", e);
        return [];
    }
};

export const getModuleById = async (id: string) => {
    try {
        const docRef = doc(db, MODULES_COLLECTION, id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as LearningModule;
        }
        return null;
    } catch (e) {
        console.error("Error getting document by ID: ", e);
        return null;
    }
};
