import json
import io
import os

try:
    import numpy as np
    import cv2
    from insightface.app import FaceAnalysis
    ML_AVAILABLE = True
except ImportError:
    ML_AVAILABLE = False

_face_app = None

def get_face_app():
    global _face_app
    if _face_app is None and ML_AVAILABLE:
        _face_app = FaceAnalysis(name='buffalo_l', providers=['CPUExecutionProvider'])
        _face_app.prepare(ctx_id=0, det_size=(640, 640))
    return _face_app

def extract_embeddings(images):
    """
    Extracts facial embeddings from a list of image bytes.
    Returns a list of 512-dimensional embeddings (as lists of floats).
    """
    if not ML_AVAILABLE:
        raise RuntimeError("insightface module is not installed or failed to load.")

    app = get_face_app()
    embeddings = []
    
    for image_bytes in images:
        try:
            nparr = np.frombuffer(image_bytes, np.uint8)
            image = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
            
            faces = app.get(image)
            if faces:
                embeddings.append(faces[0].embedding.tolist())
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
          "embeddings": [ [512 floats], ... ]
      }
    }
    """
    if not ML_AVAILABLE:
        raise RuntimeError("insightface module is not installed or failed to load.")

    try:
        app = get_face_app()
        
        nparr = np.frombuffer(image_bytes, np.uint8)
        image = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        faces = app.get(image)
        
        detected = []
        unknown_count = 0
        
        for face in faces:
            face_embedding = face.embedding
            bbox = face.bbox.astype(int)
            
            best_match_id = None
            best_distance = float('inf')
            best_name = "Unknown"
            
            for student_id, data in enrolled_embeddings.items():
                name = data.get("name", "Unknown")
                student_encs = data.get("embeddings", [])
                
                if not student_encs:
                    continue
                    
                student_encs_np = np.array(student_encs)
                distances = np.linalg.norm(student_encs_np - face_embedding, axis=1)
                min_dist = float(min(distances))
                
                if min_dist < best_distance and min_dist <= threshold:
                    best_distance = min_dist
                    best_match_id = student_id
                    best_name = name
                    
            if best_match_id:
                confidence = max(0, 1.0 - best_distance)
                detected.append({
                    "bbox": [int(bbox[0]), int(bbox[1]), int(bbox[2] - bbox[0]), int(bbox[3] - bbox[1])],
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
