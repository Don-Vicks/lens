import json
import io

try:
    import numpy as np
    import face_recognition
    ML_AVAILABLE = True
except ImportError:
    ML_AVAILABLE = False

def extract_embeddings(images):
    """
    Extracts facial embeddings from a list of image bytes.
    Returns a list of 128-dimensional embeddings (as lists of floats).
    """
    if not ML_AVAILABLE:
        raise RuntimeError("face_recognition module is not installed or failed to load. Please wait for dependencies to finish installing.")

    embeddings = []
    for image_bytes in images:
        try:
            image = face_recognition.load_image_file(io.BytesIO(image_bytes))
            # Find faces in the image
            face_encodings = face_recognition.face_encodings(image)
            if face_encodings:
                # We take the first face found in each enrollment image
                embeddings.append(face_encodings[0].tolist())
        except Exception as e:
            print(f"Error processing enrollment image: {e}")
            continue
            
    return embeddings

def process_group_photo(image_bytes, enrolled_embeddings, threshold=0.50):
    """
    Processes a group photo, detects faces, and matches them against enrolled embeddings.
    enrolled_embeddings format:
    {
      "student_id": {
          "name": "Student Name",
          "embeddings": [ [128 floats], ... ]
      }
    }
    """
    if not ML_AVAILABLE:
        raise RuntimeError("face_recognition module is not installed or failed to load. Please wait for dependencies to finish installing.")

    try:
        image = face_recognition.load_image_file(io.BytesIO(image_bytes))
        face_locations = face_recognition.face_locations(image)
        face_encodings = face_recognition.face_encodings(image, face_locations)
        
        detected = []
        unknown_count = 0
        
        for (top, right, bottom, left), face_encoding in zip(face_locations, face_encodings):
            best_match_id = None
            best_distance = float('inf')
            best_name = "Unknown"
            
            for student_id, data in enrolled_embeddings.items():
                name = data.get("name", "Unknown")
                student_encs = data.get("embeddings", [])
                
                if not student_encs:
                    continue
                    
                # Calculate distances to all enrolled photos for this student
                distances = face_recognition.face_distance(student_encs, face_encoding)
                min_dist = min(distances)
                
                if min_dist < best_distance and min_dist <= threshold:
                    best_distance = min_dist
                    best_match_id = student_id
                    best_name = name
                    
            if best_match_id:
                # Confidence is inverse of distance, capped at 1.0
                confidence = max(0, 1.0 - best_distance)
                detected.append({
                    "bbox": [left, top, right - left, bottom - top], # x, y, width, height
                    "student_id": best_match_id,
                    "name": best_name,
                    "confidence": float(confidence),
                    "distance": float(best_distance)
                })
            else:
                unknown_count += 1
                
        return {
            "detected": detected,
            "unknown_count": unknown_count
        }
    except Exception as e:
        print(f"Error processing group photo: {e}")
        return {
            "detected": [],
            "unknown_count": 0
        }
