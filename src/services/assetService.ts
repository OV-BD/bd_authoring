import { db, storage } from '../firebase/config';
import {
    collection,
    addDoc,
    getDocs,
    query,
    orderBy,
    Timestamp
} from 'firebase/firestore';
import {
    ref,
    uploadBytes,
    getDownloadURL
} from 'firebase/storage';

export interface Asset {
    id?: string;
    name: string;
    url: string;
    type: string; // 'image' | 'video' | 'audio' | 'document'
    mimeType: string;
    size: number;
    uploadedAt: Timestamp;
}

const ASSETS_COLLECTION = 'assets';
const NANOBANANA_API_KEY = "AIzaSyBtb5zpGgzjn4xAWkKwa6S_gXCwpqUnF20";
const MODEL_NAME = "gemini-2.5-flash-image"; // Reverting to the verified Nano Banana model

export const uploadAssetFromBlob = async (blob: Blob, fileName: string) => {
    try {
        const storageRef = ref(storage, `assets/${Date.now()}_${fileName}`);
        const snapshot = await uploadBytes(storageRef, blob);
        const url = await getDownloadURL(snapshot.ref);

        let type = 'document';
        if (blob.type.startsWith('image/')) type = 'image';
        else if (blob.type.startsWith('video/')) type = 'video';
        else if (blob.type.startsWith('audio/')) type = 'audio';

        const assetData: Omit<Asset, 'id'> = {
            name: fileName,
            url,
            type,
            mimeType: blob.type,
            size: blob.size,
            uploadedAt: Timestamp.now()
        };

        const docRef = await addDoc(collection(db, ASSETS_COLLECTION), assetData);
        return { id: docRef.id, ...assetData } as Asset;
    } catch (error) {
        console.error("Error uploading asset from blob:", error);
        throw error;
    }
};

export const uploadAsset = async (file: File) => {
    return uploadAssetFromBlob(file, file.name);
};

export const getAssets = async (type?: string) => {
    try {
        const assetsRef = collection(db, ASSETS_COLLECTION);
        const q = query(assetsRef, orderBy('uploadedAt', 'desc'));
        const querySnapshot = await getDocs(q);

        let assets = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as Asset[];

        if (type) {
            assets = assets.filter(a => a.type === type);
        }

        return assets;
    } catch (error) {
        console.error("Error fetching assets:", error);
        return [];
    }
};

export const generateAIAsset = async (prompt: string, type: 'image' | 'video' | 'audio') => {
    if (type !== 'image') {
        throw new Error("Currently only image generation is supported via Nano Banana.");
    }

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${NANOBANANA_API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: prompt
                                }
                            ]
                        }
                    ]
                }),
            }
        );

        const result = await response.json();

        if (!response.ok) {
            console.error("Nano Banana API Error:", result);
            if (result.error?.message?.includes("expired")) {
                throw new Error("The API key provided appears to be restricted or expired for this specific operation. Please ensure 'Generative Language API' is fully enabled in Google AI Studio and has no 'Origin' restrictions.");
            }
            throw new Error(result.error?.message || `API Error (${response.status})`);
        }

        const inlineData = result.candidates?.[0]?.content?.parts?.[0]?.inlineData;

        if (!inlineData || !inlineData.data) {
            throw new Error("The AI returned a successful response but no image data was found. Try a more descriptive prompt.");
        }

        const base64Data = inlineData.data;
        const mimeType = inlineData.mimeType || "image/png";

        // Convert base64 to Blob
        const byteCharacters = atob(base64Data);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: mimeType });

        // Upload to Firebase and save metadata
        const fileName = `ai_generated_${Date.now()}.png`;
        const asset = await uploadAssetFromBlob(blob, fileName);

        return asset;
    } catch (error) {
        console.error("Error generating AI asset:", error);
        throw error;
    }
};
