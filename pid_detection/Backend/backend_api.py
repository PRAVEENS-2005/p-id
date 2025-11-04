from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from datetime import datetime
import os
import json
import cv2
from ultralytics import YOLO
from werkzeug.utils import secure_filename

# For PDF to image conversion
from pdf2image import convert_from_path

# Load model
model = YOLO("/home/hari/pid/pid_detection/Backend/best.pt")

app = Flask(__name__)
CORS(app)  # enable CORS for all origins

# --- Serve results folder as static files ---
RESULTS_FOLDER = "/home/hari/pid/pid_detection/Backend/results"
@app.route('/results/<path:filename>')
def serve_results(filename):
    return send_from_directory(RESULTS_FOLDER, filename)
# ------------------------------------------

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(RESULTS_FOLDER, exist_ok=True)

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "bmp", "tiff", "pdf"}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def analyze_pid_sheet(image_path):
    results = model(image_path)
    component_counts = {}
    detected_components = []
    boxes_to_draw = []

    for result in results:
        boxes = result.boxes
        if boxes is not None:
            for box in boxes:
                class_id = int(box.cls[0])
                class_name = model.names[class_id]
                component_counts[class_name] = component_counts.get(class_name, 0) + 1
                detected_components.append({'type': class_name})

                # Save box coordinates for drawing
                xyxy = box.xyxy[0].tolist()  # [x1, y1, x2, y2]
                boxes_to_draw.append((xyxy, class_name))
    return component_counts, detected_components, boxes_to_draw

def build_results_json(image_path, counts, components):
    if counts is None:
        counts = {}
    if components is None:
        components = []

    components_list = []
    component_counter = {}
    for i, comp in enumerate(components, 1):
        comp_type = comp['type']
        component_counter[comp_type] = component_counter.get(comp_type, 0) + 1
        components_list.append({
            'serial_number': i,
            'component_name': comp_type,
            'component_id': f"{comp_type}_{component_counter[comp_type]:02d}"
        })

    return {
        'analysis_info': {
            'image_name': os.path.basename(image_path),
            'analysis_date': datetime.now().strftime("%Y-%m-%d"),
            'analysis_time': datetime.now().strftime("%H:%M:%S"),
            'total_components': sum(counts.values()) if counts else 0,
            'unique_symbol_types': len(counts) if counts else 0
        },
        'component_summary': counts,
        'components_list': components_list
    }

def draw_boxes(image_path, boxes_to_draw, output_path):
    image = cv2.imread(image_path)
    for xyxy, label in boxes_to_draw:
        x1, y1, x2, y2 = map(int, xyxy)
        cv2.rectangle(image, (x1, y1), (x2, y2), (128, 0, 128), 2)  # purple box
        cv2.putText(
            image,
            label,
            (x1, y1 - 5),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.5,
            (255, 255, 255),  # white text
            1,
            cv2.LINE_AA
        )
    cv2.imwrite(output_path, image)

@app.route("/analyze", methods=["POST"])
def analyze():
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400
    file = request.files["file"]
    if file.filename == "":
        return jsonify({"error": "Empty filename"}), 400
    if not allowed_file(file.filename):
        return jsonify({"error": "File type not allowed"}), 400

    filename = secure_filename(file.filename)
    filepath = os.path.join(UPLOAD_FOLDER, filename)
    file.save(filepath)

    # If PDF, convert first page to image
    if filename.lower().endswith(".pdf"):
        pages = convert_from_path(filepath, dpi=300)
        if not pages:
            return jsonify({"error": "Failed to convert PDF"}), 500
        image_path = os.path.join(UPLOAD_FOLDER, f"{os.path.splitext(filename)[0]}.png")
        pages[0].save(image_path, 'PNG')
    else:
        image_path = filepath

    counts, components, boxes_to_draw = analyze_pid_sheet(image_path)
    result_json = build_results_json(image_path, counts, components)

    # Save JSON file
    base_name = os.path.splitext(filename)[0]
    json_output_path = os.path.join(RESULTS_FOLDER, f"{base_name}.json")
    with open(json_output_path, "w") as f:
        json.dump(result_json, f, indent=4)

    # Save image with bounding boxes
    boxed_image_path = os.path.join(RESULTS_FOLDER, f"{base_name}_boxed.png")
    draw_boxes(image_path, boxes_to_draw, boxed_image_path)

    # ✅ Also save/update latest.json
    latest_json_path = os.path.join(RESULTS_FOLDER, "latest.json")
    with open(latest_json_path, "w") as f:
        json.dump(result_json, f, indent=4)

    return jsonify({
        "result_json": result_json,
        "boxed_image": f"{base_name}_boxed.png"  # only filename, React will fetch via /results/
    })

# ✅ Route to manually overwrite latest.json if needed
@app.route("/save_latest", methods=["POST"])
def save_latest():
    data = request.get_json()
    latest_json_path = os.path.join(RESULTS_FOLDER, "latest.json")
    with open(latest_json_path, "w") as f:
        json.dump(data, f, indent=4)
    return jsonify({"status": "saved"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)

